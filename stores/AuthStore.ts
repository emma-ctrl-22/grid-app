import { create } from 'zustand';
import { AuthStore, AuthUser } from '@/types';
import { auth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { Alert } from 'react-native';
import { googleAuthService } from '@/api/GoogleAuthService';
import { fetchUserProfileDirect } from '@/api/UserService';
import { initializeOneSignal, logoutOneSignal } from '@/utils/onesignal';

async function fetchUserProfile(uid: string): Promise<AuthUser | null> {
    try {
        const user = auth.currentUser;
        if (!user) return null;

        // Always try to make the API request for backend synchronization
        try {
            const idToken = await user.getIdToken();
            const userProfile = await fetchUserProfileDirect(idToken);

            return {
                uid: userProfile.uid,
                email: userProfile.email || user.email,
                displayName: userProfile.name || user.displayName || user.email?.split('@')[0],
                photoURL: null, // Excluded as requested
                createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime) : null,
                phone: userProfile.phone || user.phoneNumber,
            };
        } catch (apiError) {
            console.warn('API request failed, falling back to Firebase Auth user data:', apiError);

            // Fallback to Firebase Auth user data
            return {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName || user.email?.split('@')[0] || 'User',
                photoURL: null, // Excluded as requested
                createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime) : null,
                phone: user.phoneNumber,
            };
        }
    } catch (error) {
        console.error('Error in fetchUserProfile:', error);
        return null;
    }
}

// Helper function to handle OneSignal registration and push token API call
async function handleOneSignalRegistration(uid: string) {
    try {
        console.log('[AuthStore] Initializing OneSignal for user:', uid);
        const playerId = await initializeOneSignal(uid);

        if (playerId) {
            console.log('[AuthStore] OneSignal initialized successfully, Player ID:', playerId);

            // Get current user's ID token for API call
            const user = auth.currentUser;
            if (user) {
                const idToken = await user.getIdToken();

                // Make API call to register push token
                try {
                    const response = await fetch('*****************', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${idToken}`,
                        },
                        body: JSON.stringify({ pushToken: playerId }),
                    });

                    if (response.ok) {
                        console.log('[AuthStore] Push token registered successfully');
                    } else {
                        console.warn('[AuthStore] Failed to register push token:', response.status);
                    }
                } catch (apiError) {
                    console.warn('[AuthStore] API call to register push token failed:', apiError);
                }
            }
        } else {
            console.warn('[AuthStore] Failed to get OneSignal Player ID');
        }
    } catch (error) {
        console.warn('[AuthStore] OneSignal registration failed:', error);
        // Don't throw - let auth flow continue
    }
}

// Helper function to handle OneSignal logout and push token removal
async function handleOneSignalLogout() {
    try {
        console.log('[AuthStore] Logging out from OneSignal...');

        // Get current user's ID token for API call before logging out
        const user = auth.currentUser;
        if (user) {
            const idToken = await user.getIdToken();

            // Make API call to remove push token from database
            try {
                const response = await fetch('***********************', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${idToken}`,
                    },
                    body: JSON.stringify({ pushToken: '' }), // Empty string or the actual playerId if you store it
                });

                if (response.ok) {
                    console.log('[AuthStore] Push token removed from database successfully');
                } else {
                    console.warn('[AuthStore] Failed to remove push token from database:', response.status);
                }
            } catch (apiError) {
                console.warn('[AuthStore] API call to remove push token failed:', apiError);
            }
        }

        // Logout from OneSignal
        logoutOneSignal();
    } catch (error) {
        console.warn('[AuthStore] OneSignal logout failed:', error);
        // Still call OneSignal logout even if API call fails
        logoutOneSignal();
    }
}

export const useAuthStore = create<
    AuthStore & {
        userData: AuthUser | null;
        disabled: boolean;
        disableAccount: () => Promise<void>;
        loading: boolean;
        error: string | null;
        googleSignIn: () => Promise<void>;
        googleSignOut: () => Promise<void>;
    }
>((set) => {
    // Listen to auth state changes
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            const userProfile = await fetchUserProfile(user.uid);
            set({
                user: {
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    photoURL: user.photoURL,
                    createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime) : null,
                    phone: user.phoneNumber
                },
                userData: userProfile,
                isAuthenticated: true,
            });

            // Initialize OneSignal and register push token
            await handleOneSignalRegistration(user.uid);
        } else {
            set({
                user: null,
                userData: null,
                isAuthenticated: false,
            });

            // Note: We don't call handleOneSignalLogout here because the user is already logged out
            // and we won't have access to the ID token. The logout functions will handle this.
        }
    });

    return {
        user: null,
        userData: null,
        isAuthenticated: false,
        disabled: false,
        loading: false,
        error: null,
        login: async (email: string, password: string) => {
            set({ loading: true, error: null });
            try {
                const cred = await signInWithEmailAndPassword(auth, email, password);
                const userProfile = await fetchUserProfile(cred.user.uid);
                set({ userData: userProfile });

                // Initialize OneSignal and register push token
                await handleOneSignalRegistration(cred.user.uid);
            } catch (err: any) {
                set({ error: err?.message || 'Login failed' });
                throw err;
            } finally {
                set({ loading: false });
            }
        },
        signup: async (email: string, password: string, profile) => {
            set({ loading: true, error: null });
            try {
                // Create user in Firebase Auth
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                // Get ID token and fetch/create user profile via API
                const userProfile = await fetchUserProfile(user.uid);
                set({ userData: userProfile });

                // Initialize OneSignal and register push token
                await handleOneSignalRegistration(user.uid);
            } catch (err: any) {
                set({ error: err?.message || 'Sign up failed' });
                throw err;
            } finally {
                set({ loading: false });
            }
        },
        googleSignIn: async () => {
            set({ loading: true, error: null });
            try {
                const result = await googleAuthService.signIn();
                const user = result.firebaseUser;
                console.log('Google Sign-In successful:', user);

                // Fetch user profile via API - backend will handle user creation if needed
                const userProfile = await fetchUserProfile(user.uid);
                set({ userData: userProfile });

                // Initialize OneSignal and register push token
                await handleOneSignalRegistration(user.uid);
            } catch (err: any) {
                console.error('Google Sign-In error:', err);
                set({ error: err?.message || 'Google Sign-In failed' });
                throw err;
            } finally {
                set({ loading: false });
            }
        },
        googleSignOut: async () => {
            set({ loading: true, error: null });
            try {
                // Remove push token from database and logout from OneSignal
                await handleOneSignalLogout();

                await googleAuthService.signOut();
            } catch (err: any) {
                set({ error: err?.message || 'Google Sign-Out failed' });
            } finally {
                set({ loading: false });
            }
        },
        logout: async () => {
            set({ loading: true, error: null });
            try {
                // Remove push token from database and logout from OneSignal
                await handleOneSignalLogout();

                // Check if user is signed in with Google and sign out accordingly
                const isGoogleSignedIn = await googleAuthService.isSignedIn();
                if (isGoogleSignedIn) {
                    await googleAuthService.signOut();
                } else {
                    await signOut(auth);
                }
            } catch (err: any) {
                set({ error: err?.message || 'Logout failed' });
            } finally {
                set({ loading: false });
            }
        },
        disableAccount: async () => {
            Alert.alert(
                'Confirm Account Deletion',
                'Are you sure you want to delete your account? This action cannot be undone.',
                [
                    {
                        text: 'Cancel',
                        onPress: () => console.log('Account deletion cancelled'),
                        style: 'cancel',
                    },
                    {
                        text: 'Delete',
                        onPress: async () => {
                            try {
                                console.log("hello")
                            } catch (error) {
                                console.error('Failed to delete account:', error);
                                Alert.alert('Error', 'Something went wrong while deleting your account.');
                            }
                        },
                        style: 'destructive',
                    },
                ]
            );
            set({ disabled: true });
        },
    };
});

export type { AuthUser };
