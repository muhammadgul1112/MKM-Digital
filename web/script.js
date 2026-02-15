// Firebase authentication and product management functionality

// Import Firebase dependencies
import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_AUTH_DOMAIN',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_STORAGE_BUCKET',
    messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
    appId: 'YOUR_APP_ID'
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase authentication
const auth = firebase.auth();

// Register new user
export const registerUser = (email, password) => {
    return auth.createUserWithEmailAndPassword(email, password);
};

// Login user
export const loginUser = (email, password) => {
    return auth.signInWithEmailAndPassword(email, password);
};

// Logout user
export const logoutUser = () => {
    return auth.signOut();
};

// Firestore database
const db = firebase.firestore();

// Add product to Firestore
export const addProduct = (product) => {
    return db.collection('products').add(product);
};

// Get all products
export const getProducts = () => {
    return db.collection('products').get();
};

// Update product
export const updateProduct = (id, updatedProduct) => {
    return db.collection('products').doc(id).update(updatedProduct);
};

// Delete product
export const deleteProduct = (id) => {
    return db.collection('products').doc(id).delete();
};
