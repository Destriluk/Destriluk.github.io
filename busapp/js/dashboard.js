auth.onAuthStateChanged(function(user) {
    if (user) {
  // User is signed in, redirect to dashboard      
 let userNameElement = document.getElementById("user-name");
        if (userNameElement) {
            userNameElement.textContent = user.email; // Display the user's email
        }
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }
   
})











