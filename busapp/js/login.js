let loginbtn = document.getElementById("loginbtn");
loginbtn.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    let email = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (email === "" || password === "") {
        alert("Please fill in all the required fields.");
    } else {
        // Proceed with login logic
        firebase.auth().signInWithEmailAndPassword(email, password)
        firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION)
        .then(() => {
            return firebase.auth().signInWithEmailAndPassword(email, password);
        })
        .then((userCredential) => {
            // Login successful
            window.location.href = "dashboard.html"; // Redirect to the main page
        })
        .catch((error) => {
            // Handle login error
            alert("Error: " + error.message);
        });
    }
});
let btnforgotpassword = document.getElementById("btnforgotpassword");
btnforgotpassword.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    window.location.href = "reset.html"; // Redirect to the forgot password page
});
