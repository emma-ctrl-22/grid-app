import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import * as firebaseAuth from 'firebase/auth';        
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeAuth } from "firebase/auth";  
import Constants from 'expo-constants';      
import { googleAuthService } from './api/GoogleAuthService';

const reactNativePersistence = (firebaseAuth as any).getReactNativePersistence;
const extra = Constants.expoConfig?.extra || Constants.manifest?.extra || {};

const firebaseConfig = {
  apiKey: extra.EXPO_FIREBASE_API_KEY,
  authDomain: extra.EXPO_FIREBASE_AUTH_DOMAIN,
  databaseURL: extra.EXPO_FIREBASE_DB_URL,
  projectId: extra.EXPO_FIREBASE_PROJECT_ID,
  storageBucket:extra.EXPO_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: extra.EXPO_FIREBASE_MESSAGING_SENDER_ID,
  appId: extra.EXPO_FIREBASE_APP_ID,
  measurementId: extra.EXPO_FIREBASE_MEASUREMENT_ID
};

// LOG: Firebase module loaded (should only appear ONCE per app run)
console.log('[firebase.ts] Module loaded');

// Initialize Firebase
console.log('[firebase.ts] Initializing Firebase app...');
const app = initializeApp(firebaseConfig);
console.log('[firebase.ts] Firebase app initialized:', app.name);

// Initialize Firestore
console.log('[firebase.ts] Initializing Firestore...');
const db = getFirestore(app);
console.log('[firebase.ts] Firestore initialized');

console.log('[firebase.ts] Initializing Auth...');
const auth = initializeAuth(app, {
  persistence: reactNativePersistence(AsyncStorage),
});

// Initialize Google Sign-In
googleAuthService.configure().catch(error => {
  console.error('[firebase.ts] Failed to configure Google Sign-In:', error);
});

console.log('[firebase.ts] Auth initialized');

// Export db and auth if needed in other parts of your app
export { app, db, auth };
console.log('[firebase.ts] Exports set: db, auth');
