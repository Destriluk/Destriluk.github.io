const firebaseConfig = {
  apiKey: "AIzaSyAxzV_nj4ivbYi5VnufFLrqfUCjvCJf8Rc",
  authDomain: "busapp-18f64.firebaseapp.com",
  databaseURL: "https://busapp-18f64-default-rtdb.firebaseio.com",
  projectId: "busapp-18f64",
  storageBucket: "busapp-18f64.firebasestorage.app",
  messagingSenderId: "50843663838",
  appId: "1:50843663838:web:18dc62555f4e8c82c7314f",
  measurementId: "G-X3Y6PDBCC2"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
console.log("Firebase initialized successfully.");
function logout() {
    auth.signOut().then(() => {
        // Sign-out successful.
        window.location.href = "login.html"; // Redirect to the login page after logout
    }).catch((error) => {
        // An error happened.
        console.error("Error signing out:", error);
    });
}