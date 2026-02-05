
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD5rNBs47MvpNTHWc4iadJ0gBdAb2L0S1E",
  authDomain: "job-portal-67ea3.firebaseapp.com",
  projectId: "job-portal-67ea3",
  storageBucket: "job-portal-67ea3.appspot.com",
  messagingSenderId: "133993992890",
  appId: "1:133993992890:web:f7fafd20897b5df922a883",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

export default app;