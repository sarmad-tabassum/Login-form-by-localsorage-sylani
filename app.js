let loginSec = document.getElementById("login-sec");
let loginBack = document.getElementById("login-back");

let createSec = document.getElementById("create-sec");
let createBtn = document.getElementById("create-btn");
let formSec = document.getElementById("form-sec");

loginBack.addEventListener("click", (e) => {
  e.preventDefault();
  loginSec.style.display = "block";
  createSec.style.display = "none";
  formSec.style.display = "none";

  document.getElementById("create-form").reset();
});

let createBack = document.getElementById("create-back");

createBack.addEventListener("click", (e) => {
  e.preventDefault();
  createSec.style.display = "block";
  loginSec.style.display = "none";
  formSec.style.display = "none";

  document.getElementById("login-form").reset();
});

let gotoLoginPg = document.getElementById("go-login-pg");

gotoLoginPg.addEventListener("click", (e) => {
  e.preventDefault();
  createSec.style.display = "none";
  loginSec.style.display = "block";
  formSec.style.display = "none";

  document.getElementById("create-form").reset();
});

let gotoCreatePg = document.getElementById("go-create-pg");

gotoCreatePg.addEventListener("click", (e) => {
  e.preventDefault();
  createSec.style.display = "block";
  loginSec.style.display = "none";
  formSec.style.display = "none";

  document.getElementById("login-form").reset();
});

let gotoAdminLogin = document.getElementById("go-admin-login-pg");

gotoAdminLogin.addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = "./admin.html";
});

let createForm = document.getElementById("create-form");
let allUser = JSON.parse(localStorage.getItem("createUser")) || [];

createForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let createName = document.getElementById("create-name");
  let createEmail = document.getElementById("create-email");
  let createPass = document.getElementById("create-pass");

  let emailExist = false;

  for (let i = 0; i < allUser.length; i++) {
    if (allUser[i].userEmail == createEmail.value) {
      emailExist = true;
      break;
    }
  }

  if (emailExist) {
    alert("This Email is already in use!");
  } else {
    let createUser = {
      userName: createName.value,
      userEmail: createEmail.value,
      userPass: createPass.value,
      userAppStatus: false,
    };

    allUser.push(createUser);
    localStorage.setItem("createUser", JSON.stringify(allUser));

    alert("Account created successfully! Please Login now.");

    createSec.style.display = "none";
    loginSec.style.display = "block";
    formSec.style.display = "none";
  }
});

let loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let email = document.getElementById("login-email");
  let pass = document.getElementById("login-pass");

  allUser = JSON.parse(localStorage.getItem("createUser")) || [];

  let userLogin = false;
  let loggedInUser = null;

  // let status = false;

  for (let i = 0; i < allUser.length; i++) {
      if (
        allUser[i].userEmail == email.value &&
        allUser[i].userPass == pass.value
      ) {

        userFound = true

        if (allUser[i].userAppStatus) {
          userLogin = true;
          loggedInUser = allUser[i];
        } else {
          alert("Your account is not approved yet! Please contact Admin");
        }
        break;
      }
  }

  if (userLogin) {
    localStorage.setItem("login", true);
    localStorage.setItem("currentUser", JSON.stringify(loggedInUser));
    window.location.href = "./dashboard.html";
  } else if(!userFound) {
    alert("Invalid Email or Password!");
  }
});

function back() {
  createSec.style.display = "none";
  loginSec.style.display = "none";
  formSec.style.display = "block";
}
