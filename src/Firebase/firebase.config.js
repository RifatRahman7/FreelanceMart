// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXRYVcEdMVQreIR2WIiCcDlRqE81r9ec8",
  authDomain: "freelancemart-bdbaa.firebaseapp.com",
  projectId: "freelancemart-bdbaa",
  storageBucket: "freelancemart-bdbaa.firebasestorage.app",
  messagingSenderId: "748925516017",
  appId: "1:748925516017:web:9b97f3134440f0d1015150"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;