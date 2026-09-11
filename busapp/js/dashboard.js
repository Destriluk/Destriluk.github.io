auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











