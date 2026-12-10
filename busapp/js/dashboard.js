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
nodeREF.on('value', (snapshot) => {
    let buses = snapshot.val();
    let countConnectedBuses = Object.keys(buses || {}).length;      
    let countConnectedBusesElement = document.getElementById('countactivebuses');
    if (countConnectedBusesElement) {
        countConnectedBusesElement.textContent = countConnectedBuses; // Update the count of connected buses
    }
});
const nodeREF2 = firebase.database().ref('routes/');
nodeREF2.on('value', (snapshot) => {
    let routes = snapshot.val();
    let countActiveRoutes = Object.keys(routes || {}).length;
    let countActiveRoutesElement = document.getElementById('countactiveroutes');
    if (countActiveRoutesElement) {
        countActiveRoutesElement.textContent = countActiveRoutes; // Update the count of active routes
    }
});
const nodeREF3 = firebase.database().ref('points/');
nodeREF3.on('value', (snapshot) => {
    let points = snapshot.val();
    let countActivePoints = Object.keys(points || {}).length;
    let countActivePointsElement = document.getElementById('countactivepoints');
    if (countActivePointsElement) {
        countActivePointsElement.textContent = countActivePoints; // Update the count of active points
    }
});
const nodeREF4 = firebase.database().ref('busroutes/');
nodeREF4.on('value', (snapshot) => {
    let busroutes = snapshot.val();
    let countActiveBusroutes = Object.keys(busroutes || {}).length;
    let countActiveBusroutesElement = document.getElementById('countconnectedbuses');
    if (countActiveBusroutesElement) {
        countActiveBusroutesElement.textContent = countActiveBusroutes; // Update the count of active bus routes
    }
});
