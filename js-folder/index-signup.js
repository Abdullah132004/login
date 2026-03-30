// خاص بصفحة انشاء حساب
/*
var userNameinput = document.getElementById("name");
var emailinput = document.getElementById("email");
var passwordinput = document.getElementById("password");
var sinbtn = document.getElementById("sinbtn");
var message = document.getElementById("message");
var userContainer = JSON.parse(localStorage.getItem("users")) || [];

function signup() {
  if (
    userNameinput.value == "" ||
    emailinput.value == "" ||
    passwordinput.value == ""
  ) {
    message.innerHTML = "All Inputs Are Required";
    message.style.color = "red";
    return;
  }
  if (userContainer.some((u) => u.email === emailinput.value)) {
    message.innerHTML = "Email Already Exist";
    message.style.color = "red";
  } else {
    userContainer.push({
      username: userNameinput.value,
      email: emailinput.value,
      password: passwordinput.value,
    });
    localStorage.setItem("users", JSON.stringify(userContainer));
    message.innerHTML = "Success! Redirecting...";
    message.style.color = "green";
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1000);
  }
}
sinbtn.addEventListener("click", signup);
