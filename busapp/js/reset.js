let resetbtn = document.getElementById("resetbtn");
resetbtn.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    let email = document.getElementById("username").value;
    if (email === "") {
        alert("Please enter your email address.");
        return;
    }else {
        // Proceed with password reset logic
        firebase.auth().sendPasswordResetEmail(email)
            .then(function() {
                alert("Password reset email sent successfully.");
            })
            .catch(function(error) {
                alert("Error sending password reset email: " + error.message);
            });
    }
});