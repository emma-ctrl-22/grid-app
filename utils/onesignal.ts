import { OneSignal, LogLevel } from 'react-native-onesignal';
import Logger from './logger'; // Assuming logger is in utils

// Function to initialize OneSignal and login the user
export const initializeOneSignal = async (externalUserId: string): Promise<string | null> => {
    // Use EXPO_PUBLIC_ prefix for client-side access
    const oneSignalAppId = '03994d1a-23f9-49de-85de-558f79a117f3';

    if (!oneSignalAppId) {
        Logger.error('OneSignal', 'EXPO_PUBLIC_ONE_SIGNAL_APP_ID not found in environment variables.');
        return null;
    }

    // Set log level for debugging
    OneSignal.Debug.setLogLevel(LogLevel.Verbose);

    Logger.info('OneSignal', 'Initializing...', { appId: oneSignalAppId });
    // Initialize OneSignal
    OneSignal.initialize(oneSignalAppId);

    // Request push notification permission (recommended)
    try {
        Logger.info('OneSignal', 'Requesting notification permission...');
        const permissionAccepted = await OneSignal.Notifications.requestPermission(true);
        Logger.info('OneSignal', 'Notification permission accepted:', { permissionAccepted });
    } catch (error) {
        Logger.error('OneSignal', 'Error requesting notification permission', error);
        // Decide if you want to proceed without permission or return null
    }

    // Login the user with their external ID (your app's user ID, e.g., Firebase UID)
    // This associates the device (Player ID) with your user record.
    try {
        Logger.info('OneSignal', 'Logging in user with external ID:', { externalUserId });
        await OneSignal.login(externalUserId);
        Logger.info('OneSignal', 'User logged in successfully.');

        // Correct way to retrieve the Player ID
        const playerId = OneSignal.User.pushSubscription.getPushSubscriptionId();
        // const playerId = OneSignal.User.pushSubscription.id; // Old incorrect way

        if (playerId) {
            Logger.info('OneSignal', 'Retrieved Player ID:', { playerId });
            // Optional: Store player ID locally if needed elsewhere
            // await AsyncStorage.setItem('oneSignalPlayerId', playerId);
            return playerId;
        } else {
            Logger.warn('OneSignal', 'Could not retrieve Player ID after login.');
            // You might want to listen for subscription changes if the ID isn't immediately available
            // OneSignal.User.pushSubscription.addObserver((state) => { ... });
            return null;
        }
    } catch (error) {
        Logger.error('OneSignal', 'Error logging in OneSignal user', { error, externalUserId });
        return null;
    }
};

// Function to logout the user from OneSignal
export const logoutOneSignal = () => {
    Logger.info('OneSignal', 'Logging out user...');
    OneSignal.logout();
};