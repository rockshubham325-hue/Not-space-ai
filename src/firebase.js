import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase Web configuration for the NoteSpace AI project.
// These values identify the client app; Firestore Rules must protect all data.
const c = {
  apiKey: "AIzaSyDN9-t7ahYiRS2-SKpdh4i3gG73nw8DY7g",
  authDomain: "notespace-81659.firebaseapp.com",
  projectId: "notespace-81659",
  storageBucket: "notespace-81659.firebasestorage.app",
  messagingSenderId: "817752693474",
  appId: "1:817752693474:web:a1e0f5d6ef073d8254dcbb",
};

const app = initializeApp(c);
export const firebaseReady = true;
export const auth = getAuth(app);
export const db = getFirestore(app);
