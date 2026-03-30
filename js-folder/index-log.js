// خاص بصفحة تسجيل الدخول
var emailinput = document.getElementById("email-log");
var passwordinput = document.getElementById("password-log");
var loginBtn = document.getElementById("LoginBtn");
var message = document.getElementById("message");
var userContainer = JSON.parse(localStorage.getItem("users")) || [];

function login() {
  var email = emailinput.value;
  var pass = passwordinput.value;
  if (email == "" || pass == "") {
    message.innerHTML = "All inputs are required";
    message.style.color = "red";
    return;
  }
  var found = userContainer.find(
    (u) => u.email === email && u.password === pass,
  );
  if (found) {
    localStorage.setItem("loggedInUser", found.username);
    window.location.href = "./html-folder/index-welcome.html";
  } else {
    message.innerHTML = "Incorrect email or password";
    message.style.color = "red";
  }
}
loginBtn.addEventListener("click", login);
