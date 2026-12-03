let registerbtn = document.getElementById("registerbtn");
registerbtn.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmpassword = document.getElementById("confirmpassword").value;
    let firstname = document.getElementById("firstname").value;
    let lastname = document.getElementById("lastname").value;
    if  (email === "" || password === "" || confirmpassword === "" || firstname === "" || lastname === "" ) {
        alert("Please fill in all the required fields.");
    }else {
        // Proceed with registration logic
        if (password !== confirmpassword) {
            alert("Passwords do not match.");
        }else{
            // Proceed with registration logic
            firebase.auth().createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Registration successful
                let newemail = email.replace(/\./g, '_dot_').replace(/@/g, '_at_'); // Replace dots with commas and @ with _at_
               firebase.database().ref('users/' + newemail).set({
                    firstname: firstname,
                    lastname: lastname,
                    email: email,
                    createdAt: new Date().toISOString(),
                    status: "active"
                });
                window.location.href = "login.html"; // Redirect to the login page after successful registration
            })
            .catch((error) => {
                // Handle registration error
                alert("Error: " + error.message);
            });
        }
    }
});
