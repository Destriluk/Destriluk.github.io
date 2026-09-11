let btnaddbus = document.getElementById('btnaddbus')
btnaddbus.addEventListener('click', () =>{
let txtbusnumber = document.getElementById('txtbusnumber').value
let txtcapacity = document.getElementById('txtcapacity').value 
if(txtbusnumber == '' || txtcapacity == ''){
    alert('Please fill all the fields')
}else{
    if(txtcapacity < 15 || txtcapacity > 58){
        alert('Capacity must be between 15 and 58')
    }else{
     firebase.database().ref('buses/' + txtbusnumber).set({
        busnumber: txtbusnumber,
        capacity: txtcapacity
    })
    alert('Bus added successfully')
    document.getElementById('txtbusnumber').value = ""
    document.getElementById('txtcapacity').value = ""
}
}
})

firebase.database().ref('buses/').on('value', (snapshot) => {
    let buses = snapshot.val()
    let buslist = document.getElementById('buslist')
    buslist.innerHTML = ''
    for(let bus in buses){
        buslist.innerHTML += `
            <tr>
                <td> ${Object.keys(buses).indexOf(bus) + 1} </td>
                <td> ${buses[bus].busnumber} </td>
                <td> ${buses[bus].capacity} </td>
                <td>
                    <button class="delete" onclick="deleteBus('${bus}')">Delete</button>
                    <button class="route">Add Route</button>
                    <button>Update</button>
                </td>
            </tr>
        `
    }
})
function deleteBus(busId) {
    if(!confirm('Are you sure you want to delete this bus?')) {
        return;   
    }  firebase.database().ref('buses/' + busId).remove()     
    alert('Bus deleted successfully') 
}
auth.onAuthStateChanged(function(user) {
    if (user) {
        // User is signed in, redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        window.location.href = "login.html"; // Redirect to login page if not signed in
    }

})











