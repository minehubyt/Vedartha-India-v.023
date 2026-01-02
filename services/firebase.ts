
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyClSGcD-yN2sn1FVxJYaedTdHhWD1EDz4Q",
  authDomain: "vedarthaindia.firebaseapp.com",
  databaseURL: "https://vedarthaindia-default-rtdb.firebaseio.com",
  projectId: "vedarthaindia",
  storageBucket: "vedarthaindia.firebasestorage.app",
  messagingSenderId: "267652389617",
  appId: "1:267652389617:web:e6cfe902b90e27d65d2750",
  measurementId: "G-1D29GKJSSK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
