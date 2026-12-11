let selectbus = document.getElementById('selectbus')
firebase.database().ref('buses/').on('value', (snapshot) => {
    selectbus.innerHTML = ''
    let buses = snapshot.val()
    for(let key in buses){
        let option = document.createElement('option')
        option.value = key
        option.text = buses[key].busnumber
        selectbus.appendChild(option)
    }
})

let selectroute = document.getElementById('selectroute')
firebase.database().ref('routes/').on('value', (snapshot) => {
    selectroute.innerHTML = ''
    let routes = snapshot.val()
    for(let key in routes){
        let option = document.createElement('option')
        option.value = key
        option.text = routes[key].routeKey
        selectroute.appendChild(option)
    }
})

let btnconnect = document.getElementById('btnconnect')
btnconnect.addEventListener('click', () => {
    let bus = selectbus.value
    let route = selectroute.value
    // Do something with the selected bus and route
    firebase.database().ref('busroutes/' + bus + '_' + route).set({
        bus: bus,
        route: route,
        status: 'active',
        createAt: firebase.database.ServerValue.TIMESTAMP
    })
  alert('Bus connected to route successfully')
})
firebase.database().ref('busroutes/').on('value', (snapshot) => {
    let busroutes = snapshot.val()
    let busroutelist = document.getElementById('busroutelist')
    busroutelist.innerHTML = ''  
    for(let busroute in busroutes){
        busroutelist.innerHTML += `
            <tr>
                <td> ${Object.keys(busroutes).indexOf(busroute) + 1} </td>
                <td> ${busroutes[busroute].bus} </td>
                <td> ${busroutes[busroute].route} </td>
                <td> ${busroutes[busroute].status} </td>
                <td>
                    <button class="delete" onclick="deleteBusRoute('${busroute}')">Delete</button>
                </td>
            </tr>
        `
    }
})
function deleteBusRoute(busrouteId) {
    if(!confirm('Are you sure you want to delete this bus route?')) {
        return;   
    }   
    firebase.database().ref('busroutes/' + busrouteId).remove()
    alert('Bus route deleted successfully')
}
auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











