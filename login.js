let loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", function () {

  let inputUser = document.querySelector(".user").value;
  let inputPass = document.querySelector(".pass-2").value;

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  if (inputUser === savedUser && inputPass === savedPass) {
               document.querySelector(".credentials").textContent = "Login success please wait...";
    document.querySelector(".credentials").style.color = "green";
    
    setTimeout(() => {
  }, 2000);
  } else {
    document.querySelector(".credentials").textContent = "Invalid account!";
    document.querySelector(".credentials").style.color = "red"
  }

});