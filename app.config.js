import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  name: "gridguard",
  slug: "gridguard",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  scheme: "***********************",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  splash: {
    image: "./assets/icon.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
    dark: {
      image: "./assets/icon.png",
      resizeMode: "contain",
      backgroundColor: "#000000"
    }
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.Threedot1.gridguard",
    infoPlist: {
      CFBundleDisplayName: "GridGuard",
      CFBundleName: "GridGuard"
    },
    googleServicesFile: "./GoogleService-Info.plist"
  },
  android: {
    package: "com.Threedot1.gridguard",
    icon: "./assets/icon.png",
    adaptiveIcon: {
      foregroundImage: "./assets/icon.png",
      backgroundColor: "#ffffff"
    },
    splash: {
      image: "./assets/icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
      dark: {
        image: "./assets/icon.png",
        resizeMode: "contain",
        backgroundColor: "#000000"
      }
    },
    permissions: [
      "CAMERA"
    ],
    googleServicesFile: "./google-services.json"
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/favicon.png"
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff"
      }
    ],
    [
      "expo-camera",
      {
        cameraPermission: "Allow $(PRODUCT_NAME) to access your camera",
        microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone",
        recordAudioAndroid: true
      }
    ],
    [
      "@react-native-google-signin/google-signin",
      {
        iosUrlScheme: "***************"
      }
    ],
      [
          "onesignal-expo-plugin",
          {
              "mode": "development"
          }
      ]
  ],
  experiments: {
    typedRoutes: true
  },
  extra: {
    eas: {
      projectId: "*******************"
    },
    EXPO_FIREBASE_API_KEY: process.env.EXPO_FIREBASE_API_KEY,
    EXPO_FIREBASE_AUTH_DOMAIN: process.env.EXPO_FIREBASE_AUTH_DOMAIN,
    EXPO_FIREBASE_DB_URL: process.env.EXPO_FIREBASE_DB_URL,
    EXPO_FIREBASE_PROJECT_ID: process.env.EXPO_FIREBASE_PROJECT_ID,
    EXPO_FIREBASE_STORAGE_BUCKET: process.env.EXPO_FIREBASE_STORAGE_BUCKET,
    EXPO_FIREBASE_MESSAGING_SENDER_ID: process.env.EXPO_FIREBASE_MESSAGING_SENDER_ID,
    EXPO_FIREBASE_APP_ID: process.env.EXPO_FIREBASE_APP_ID,
    EXPO_FIREBASE_MEASUREMENT_ID: process.env.EXPO_FIREBASE_MEASUREMENT_ID,
    GOOGLE_SIGNIN_WEB_CLIENT_ID: "**************************************",
    GOOGLE_SIGNIN_IOS_CLIENT_ID: "**************************************",
    GOOGLE_SIGNIN_ANDROID_CLIENT_ID: "**************************************"
  }
});