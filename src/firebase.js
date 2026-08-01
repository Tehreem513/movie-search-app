import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Temporary demo config for authentication flow
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForAssignmentProject12345",
  authDomain: "movie-app-demo.firebaseapp.com",
  projectId: "movie-app-demo",
  storageBucket: "movie-app-demo.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);