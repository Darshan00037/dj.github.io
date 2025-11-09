function showRegister() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "flex";
}

function showLogin() {
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
}

function register() {
  let newUser = document.getElementById("newUsername").value;
  let newEmail = document.getElementById("newEmail").value;
  let newPass = document.getElementById("newPassword").value;
  let confirmPass = document.getElementById("confirmPassword").value;
  let registerMsg = document.getElementById("registerMsg");

  if (!newUser || !newEmail || !newPass || !confirmPass) {
    registerMsg.style.color = "red";
    registerMsg.textContent = "Please fill all fields!";
    return;
  }

  if (newPass !== confirmPass) {
    registerMsg.style.color = "red";
    registerMsg.textContent = "Passwords do not match!";
    return;
  }

  localStorage.setItem("username", newUser);
  localStorage.setItem("email", newEmail);
  localStorage.setItem("password", newPass);

  registerMsg.style.color = "green";
  registerMsg.textContent = "Registration successful! Redirecting to login...";

  setTimeout(showLogin, 1500);
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    openPortfolio();
  } else {
    errorMsg.textContent = "Invalid Username or Password!";
  }
}

function logout() {
  document.getElementById("portfolio").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

function openPortfolio() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("portfolio").style.display = "block";
}
