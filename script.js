let username;

let password;

let variable;

let myBtn = document.querySelector(".btn");

myBtn.addEventListener("click", function () {
    username = document.querySelector(".mytext").value;
    
    password = document.querySelector(".pass").value;
    if (username == "" && password == "") {
        document.querySelector(".error").textContent = "Fill all fields!"
        document.querySelector(".error").style.color = "red"
    }else{     document.querySelector(".nav").textContent = "username:" + username;
        document.querySelector(".nav-2").textContent = "password:" + password;
        document.querySelector(".created").style.display = "block";
        
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
    }
})

let buttons = document.querySelector(".btn-2");

buttons.addEventListener("click", function () {
    document.querySelector(".created").style.display = "none"
})