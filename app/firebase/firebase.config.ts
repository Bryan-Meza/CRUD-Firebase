// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDL6e4mJgQny7eoA66HmzOG9Re4ZSqjZR8",
    authDomain: "todolist-firebaseapp-10992.firebaseapp.com",
    projectId: "todolist-firebaseapp-10992",
    storageBucket: "todolist-firebaseapp-10992.firebasestorage.app",
    messagingSenderId: "789477214198",
    appId: "1:789477214198:web:48bfe7b015be50a73a69d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Add connection to the proyect
const db = getFirestore(app);

export { db }