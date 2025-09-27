//HTML elements
var loginEmail = document.getElementById("loginEmail");
var loginPassword = document.getElementById("loginPassword");
var loginButton = document.querySelector('.loginButton');
var signinName = document.getElementById("SigninNameId");
var signinEmail = document.getElementById("SigninEmailId");
var signinPassword = document.getElementById("SigninPasswordId");
var userName = document.querySelector("span")
 
if (loginButton) {
    loginButton.addEventListener("click", loginIn);
}
//variables
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
if (localStorage.getItem("usersStored") != null){
    var users = JSON.parse(localStorage.getItem("usersStored"));
}else{
    var users = [];
}

//fuctions
// SIGN IN:
function saveUser(){
    var valid = validateUser(emailRegex,signinEmail) && validateUser(passwordRegex,signinPassword);
    var validName = signinName.value.trim() !== "";
    if (valid && validName == true){
        for (var i = 0; i < users.length; i++) {
            if (users[i].email === signinEmail.value) {
                document.querySelector(".alert").textContent = "Email already taken";
                document.querySelector(".alert").classList.remove("d-none");
                document.querySelector(".success").classList.add("d-none");
                return; 
            }
        }
        var user = {
            name: signinName.value,
            email: signinEmail.value ,
            password: signinPassword.value,
        }
        users.push(user);
        localStorage.setItem("usersStored",JSON.stringify(users));

        document.querySelector(".alert").classList.add("d-none");
        document.querySelector(".success").classList.remove("d-none");
    }else{
        document.querySelector(".alert").textContent = " All inputs are required";
        document.querySelector(".alert").classList.remove("d-none");
        document.querySelector(".success").classList.add("d-none");
    }
}
function validateUser(regex,element){
    if(regex.test(element.value)){
        element.nextElementSibling.classList.add("d-none");
        return true;
    }else{
        element.nextElementSibling.classList.remove("d-none");
        return false;
    }

}
// LOGIN:
function loginIn(){
    var email = loginEmail.value;
    var password = loginPassword.value;
    
    if ( email === "" || password === ""){
        document.querySelector(".alert").textContent = " All inputs are required";
        document.querySelector(".alert").classList.remove("d-none");
        document.querySelector(".success").classList.add("d-none");
        return;
    }
    for (var i = 0 ; i < users.length; i++){
        if(users[i].email === email && users[i].password === password){
            localStorage.setItem("currentUser", JSON.stringify(users[i]));
            document.querySelector(".alert").classList.add("d-none");
            document.querySelector(".success").textContent = "Login Successfully! ";
            document.querySelector(".success").classList.remove("d-none");
            setTimeout(function () {
                window.open("welcome.html", "_self");
              }, 1500);
           

            return;
            
            
        }
    }
            document.querySelector(".alert").textContent = " Invalid email or password";
            document.querySelector(".alert").classList.remove("d-none");
            document.querySelector(".success").classList.add("d-none");
       
    
}

var currentUser = JSON.parse(localStorage.getItem("currentUser"));
var userNameSpan = document.getElementById("userName");

if (userNameSpan && currentUser) {
    userNameSpan.textContent = currentUser.name;
}


if (userNameSpan && !currentUser) {
    window.open("index.html", "_self");
}


var logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
        window.open("index.html", "_self");
    });
}
