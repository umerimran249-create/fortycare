// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyARzO1m-6TnVFdOlql8RwpFAQhoUuWWRpQ",
  authDomain: "firstfortycare.firebaseapp.com",
  projectId: "firstfortycare",
  storageBucket: "firstfortycare.firebasestorage.app",
  messagingSenderId: "541565644588",
  appId: "1:541565644588:web:2d1f2fe9f1d5e449534689",
  measurementId: "G-F9KNQJDKTM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser, not during SSR)
let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };

