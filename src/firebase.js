
import { initializeApp } from "firebase/app";

import {getAuth, GoogleAuthProvider} from"firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ewgenkey.firebaseapp.com",
  projectId: "ewgenkey",
  storageBucket: "ewgenkey.firebasestorage.app",
  messagingSenderId: "864563624819",
  appId: "1:864563624819:web:6e56dd911eb64d6e34e306"
};


const app = initializeApp(firebaseConfig);
const auth =getAuth(app)
const provider=new GoogleAuthProvider()
export {auth,provider}
