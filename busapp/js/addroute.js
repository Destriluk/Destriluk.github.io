let selectfrom = document.getElementById('selectfrom')
let selectto = document.getElementById('selectto')
firebase.database().ref('points/').on('value', (snapshot) => {
    selectfrom.innerHTML = ''
    selectto.innerHTML = ''
    let points = snapshot.val()
    for(let key in points){
        let optionFrom = document.createElement('option')
        optionFrom.value = key
        optionFrom.text = points[key].point
        selectfrom.appendChild(optionFrom)

        let optionTo = document.createElement('option')
        optionTo.value = key
        optionTo.text = points[key].point
        selectto.appendChild(optionTo)
    }
})
document.getElementById('btnaddroute').addEventListener('click', () => {
    let from = selectfrom.value
    let to = selectto.value
    if(from == '' || to == ''){
        alert('Please fill all the fields')
    }else if(from == to){
        alert('From and To points cannot be the same')
    }
    else{
        let routeKey = from + '_' + to
        firebase.database().ref('routes/' + routeKey).set({
            from: from,
            to: to,
            createAt: firebase.database.ServerValue.TIMESTAMP,
            routeKey: routeKey
        })
        alert('Route added successfully')
    }
}) 

firebase.database().ref('routes/').on('value', (snapshot) => {
    let routes = snapshot.val()
    let routelist = document.getElementById('routelist')
    routelist.innerHTML = ''
    for(let route in routes){
        routelist.innerHTML += `
            <tr>
                <td> ${Object.keys(routes).indexOf(route) + 1} </td>
                <td> ${routes[route].routeKey} </td>
                <td> ${routes[route].from} </td>
                <td> ${routes[route].to} </td>
                <td>
                    <button class="delete" onclick="deleteRoute('${route}')">Delete</button>
                    <button>Update</button>
                </td>
            </tr>
        `
    }
})


function deleteRoute(routeId) {
    if(!confirm('Are you sure you want to delete this route?')) {
        return;   
    }   
    firebase.database().ref('routes/' + routeId).remove()
    alert('Route deleted successfully')
}
auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











