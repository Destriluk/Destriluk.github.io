let btnaddpoint = document.getElementById('btnaddpoint')
btnaddpoint.addEventListener('click', () =>{
let starthere = document.getElementById('starthere').value
if(starthere == ''){
    alert('Please fill all the fields')
}else{
    firebase.database().ref('points/' + starthere).set({
        point: starthere,
        createAt: firebase.database.ServerValue.TIMESTAMP
    })
    alert('Point added successfully')
    document.getElementById('starthere').value = ""
}
})

firebase.database().ref('points/').on('value', (snapshot) => {
    let points = snapshot.val()
    let pointlist = document.getElementById('pointlist')
    pointlist.innerHTML = ''  
    for(let point in points){
        pointlist.innerHTML += `
            <tr>
                <td> ${Object.keys(points).indexOf(point) + 1} </td>
                <td> ${points[point].point} </td>
                <td>
                    <button class="delete" onclick="deletePoint('${point}')">Delete</button>
                    <button class="route">Add Route</button>
                    <button>Update</button>
                </td>
            </tr>
        `
    }
})

function deletePoint(pointId) {
    if(!confirm('Are you sure you want to delete this point?')) {
        return;   
    }   
    firebase.database().ref('points/' + pointId).remove()
    alert('Point deleted successfully')
}
auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











