import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDFD22C565LwdpMcPqXlWowSvvKxN0S_LE",
  authDomain: "your-big-cat-firebase.firebaseapp.com",
  projectId: "your-big-cat-firebase",
  storageBucket: "your-big-cat-firebase.firebasestorage.app",
  messagingSenderId: "273649125898",
  appId: "1:273649125898:web:46476b4852fcf11485adf3",
  measurementId: "G-MECG8D1CJZ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);