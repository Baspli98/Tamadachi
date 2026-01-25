// Import the functions you need from the SDKs you need
import { getReactNavigationConfig } from "expo-router/build/getReactNavigationConfig";
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";

import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6muROvREQysZUog5dshy8QrnIwxu-ELU",
  authDomain: "tamadachi-2ed5c.firebaseapp.com",
  projectId: "tamadachi-2ed5c",
  storageBucket: "tamadachi-2ed5c.firebasestorage.app",
  messagingSenderId: "313391444142",
  appId: "1:313391444142:web:9bf585ada0c7379f7d3d3f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});