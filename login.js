function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if(!user){
        alert("No account found");
        return;
    }

    if(email === user.email && password === user.password){
        localStorage.setItem("loggedIn","true");

        if(user.role === "admin"){
            window.location.href = "admin-dashboard.html";
        } else if(user.role === "user"){
            window.location.href = "user-dashboard.html";
        } else {
            window.location.href = "dashboard.html";
        }

    } else {
        alert("Invalid Login Credentials");
    }
}

function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    const eyeOpen = button.querySelector('.eye-open');
    const eyeClosed = button.querySelector('.eye-closed');

    if (input.type === "password") {
        input.type = "text";
        if (eyeOpen && eyeClosed) {
            eyeOpen.style.display = "none";
            eyeClosed.style.display = "inline-block";
        } else {
            button.textContent = "🙈";
        }
    } else {
        input.type = "password";
        if (eyeOpen && eyeClosed) {
            eyeOpen.style.display = "inline-block";
            eyeClosed.style.display = "none";
        } else {
            button.textContent = "👁";
        }
    }
}