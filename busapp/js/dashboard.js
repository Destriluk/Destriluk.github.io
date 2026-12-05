auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











