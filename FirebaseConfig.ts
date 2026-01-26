// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth, Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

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
let auth: Auth;
if (Platform.OS !== 'web') {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} else {
  auth = getAuth(app);
}
export { auth };
export const db = getFirestore(app);