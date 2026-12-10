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
const nodeREF = firebase.database().ref('buses/');
onValue(nodeREF, (snapshot) => {
    const data = snapshot.val();
    const countActiveBuses = Object.keys(data || {}).length;
    document.getElementById('countactivebuses').textContent = countActiveBuses;
}
)
const nodeREF2 = firebase.database().ref('points/');
onValue(nodeREF2, (snapshot) => {
    const data = snapshot.val();
    const countActivePoints = Object.keys(data || {}).length;
    document.getElementById('countactivepoints').textContent = countActivePoints;
});

const nodeREF3 = firebase.database().ref('connectedbuses/');
onValue(nodeREF3, (snapshot) => {
    const data = snapshot.val();
    const countConnectedBuses = Object.keys(data || {}).length;
    document.getElementById('countconnectedbuses').textContent = countConnectedBuses;
});






