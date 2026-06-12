if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
}

let user = JSON.parse(localStorage.getItem("user"));

document.getElementById("username").innerText = user.username;
document.getElementById("email").innerText = user.email;

document.getElementById("userInfo").innerHTML = `
    <div class="profile-details">
        <div class="detail-row"><span>Total Orders</span><strong>125</strong></div>
        <div class="detail-row"><span>Active Shipments</span><strong>42</strong></div>
        <div class="detail-row"><span>Warehouses</span><strong>12</strong></div>
        <div class="detail-row"><span>Delivered</span><strong>780</strong></div>
    </div>
`;

function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}