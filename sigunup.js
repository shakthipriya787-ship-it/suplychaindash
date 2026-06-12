function signup() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let role = document.getElementById("role").value;
    let terms = document.getElementById("terms").checked;

    if (username === "" || email === "" || password === "" || confirmPassword === "" || role === "") {
        alert("Please fill all fields and select a role");
        return;
    }

    if (username.length > 16) {
        alert("Username must not exceed 16 characters");
        return;
    }

    if (/[0-9]/.test(username)) {
        alert("Username must contain only letters");
        return;
    }

    if (!validateEmail()) {
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    if (!terms) {
        alert("Please agree to the Terms & Conditions");
        return;
    }

    const user = {
        username: username,
        email: email,
        password: password,
        role: role
    };

    localStorage.setItem("user", JSON.stringify(user));
    window.location.href = "login.html";
}

function validateEmail() {
    let email = document.getElementById("email").value.trim();
    let errorSpan = document.getElementById("emailError");
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        errorSpan.style.display = "none";
        return true;
    }

    if (!emailRegex.test(email)) {
        errorSpan.style.display = "block";
        return false;
    }

    errorSpan.style.display = "none";
    return true;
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


