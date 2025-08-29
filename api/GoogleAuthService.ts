import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { signInWithCredential, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra || Constants.manifest?.extra || {};

export class GoogleAuthService {
  private static instance: GoogleAuthService;

  public static getInstance(): GoogleAuthService {
    if (!GoogleAuthService.instance) {
      GoogleAuthService.instance = new GoogleAuthService();
    }
    return GoogleAuthService.instance;
  }

  public async configure() {
    try {
      await GoogleSignin.configure({
        webClientId: extra.GOOGLE_SIGNIN_WEB_CLIENT_ID,
        iosClientId: extra.GOOGLE_SIGNIN_IOS_CLIENT_ID,
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
      console.log('[GoogleAuthService] Google Sign-In configured successfully');
    } catch (error) {
      console.error('[GoogleAuthService] Error configuring Google Sign-In:', error);
      throw error;
    }
  }

  public async signIn() {
    try {
      console.log('[GoogleAuthService] Starting Google Sign-In...');

      // Check if device supports Google Play Services
      await GoogleSignin.hasPlayServices();

      // Get user info from Google
      const userInfo = await GoogleSignin.signIn();
      console.log('[GoogleAuthService] Google Sign-In successful:', userInfo.data?.user.email);

      // Get the ID token
      const idToken = userInfo.data?.idToken;

      if (!idToken) {
        throw new Error('No ID token received from Google Sign-In');
      }

      // Create Firebase credential
      const googleCredential = GoogleAuthProvider.credential(idToken);

      // Sign in to Firebase with the Google credential
      const firebaseUser = await signInWithCredential(auth, googleCredential);
      console.log('[GoogleAuthService] Firebase sign-in successful:', firebaseUser.user.email);

      return {
        firebaseUser: firebaseUser.user,
        googleUser: userInfo.data?.user,
      };
    } catch (error) {
      console.error('[GoogleAuthService] Error during Google Sign-In:', error);
      throw error;
    }
  }

  public async signOut() {
    try {
      console.log('[GoogleAuthService] Starting Google Sign-Out...');

      // Sign out from Google
      await GoogleSignin.signOut();

      // Sign out from Firebase
      await auth.signOut();

      console.log('[GoogleAuthService] Sign-Out successful');
    } catch (error) {
      console.error('[GoogleAuthService] Error during sign-out:', error);
      throw error;
    }
  }

  public async getCurrentUser() {
    try {
      return await GoogleSignin.getCurrentUser();
    } catch (error) {
      console.error('[GoogleAuthService] Error getting current user:', error);
      return null;
    }
  }

  public async isSignedIn(): Promise<boolean> {
    try {
      return await GoogleSignin.isSignedIn();
    } catch (error) {
      console.error('[GoogleAuthService] Error checking sign-in status:', error);
      return false;
    }
  }
}

export const googleAuthService = GoogleAuthService.getInstance();

