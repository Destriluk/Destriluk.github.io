let loginbtn = document.getElementById("loginbtn");

// 1. Display clean frosted error banner inside the login card
function showError(message) {
    let errorBox = document.getElementById("login-error");
    if (!errorBox) {
        errorBox = document.createElement("div");
        errorBox.id = "login-error";
        const card = document.querySelector(".glassmorphism");
        card.insertBefore(errorBox, card.firstChild);
    }
    errorBox.textContent = message;
    errorBox.style.display = "block";
}

function hideError() {
    const errorBox = document.getElementById("login-error");
    if (errorBox) {
        errorBox.style.display = "none";
    }
}

// 2. Convert Firebase error codes/JSON into friendly messages
function getFriendlyError(error) {
    const raw = (error.code || "") + " " + (error.message || "");
    if (
        raw.includes("INVALID_LOGIN_CREDENTIALS") ||
        raw.includes("wrong-password") ||
        raw.includes("user-not-found") ||
        raw.includes("invalid-credential")
    ) {
        return "Incorrect email or password. Please try again.";
    }
    if (raw.includes("invalid-email")) {
        return "Please enter a valid email address.";
    }
    if (raw.includes("user-disabled")) {
        return "This account has been disabled. Contact support.";
    }
    if (raw.includes("too-many-requests")) {
        return "Too many failed attempts. Please wait a few minutes and try again.";
    }
    if (raw.includes("network-request-failed")) {
        return "Network error. Please check your internet connection.";
    }
    return "Login failed. Please check your details and try again.";
}

// 3. Login button handler
loginbtn.addEventListener("click", function(event) {
    event.preventDefault();
    hideError();

    let email = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        showError("Please enter both your email and password.");
        return;
    }

    // Show loading feedback on button while Firebase checks credentials
    loginbtn.disabled = true;
    loginbtn.textContent = "Logging in...";

    firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION)
        .then(() => {
            return firebase.auth().signInWithEmailAndPassword(email, password);
        })
        .then((userCredential) => {
            window.location.href = "dashboard.html";
        })
        .catch((error) => {
            showError(getFriendlyError(error));
            loginbtn.disabled = false;
            loginbtn.textContent = "Login";
        });
});

let btnforgotpassword = document.getElementById("btnforgotpassword");
btnforgotpassword.addEventListener("click", function(event) {
    event.preventDefault();
    window.location.href = "reset.html";
});
