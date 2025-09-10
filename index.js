function login() {
  const loginName = document.querySelector("#login-name").value.trim();
  const message = document.querySelector("#msg");
  if (loginName === "") {
    message.innerHTML = "Please enter your username";
  } else {
    localStorage.setItem("userName", loginName);
    console.log("Attempting to redirect to main.html");
    window.location.href = "main.html";
  }
}