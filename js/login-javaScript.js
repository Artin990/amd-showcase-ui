"use strict";

// log in form

const emailInpEl = document.querySelector(".email-inp");
const passInpEl = document.querySelector(".password-inp");
const loginForm = document.querySelector(".inp-sign-in");
const errMasBox = document.querySelector(".err-message");

let userValue = JSON.parse(localStorage.user);

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (
    emailInpEl.value == userValue.email &&
    passInpEl.value == userValue.password
  ) {
    emailInpEl.value = "";
    passInpEl.value = "";
    window.location.href = "./products.html";
  } else {
    errMasBox.textContent = "The password or email is incorrect";
  }
});

//change password input type

const changeToPassType = document.querySelector(".bx-low-vision");
const changeToTextType = document.querySelector(".bx-show-alt");

changeToTextType.addEventListener("click", () => {
  passInpEl.type = "text";
  changeToTextType.classList.add("hide-icon");
  changeToPassType.classList.remove("hide-icon");
});

changeToPassType.addEventListener("click", () => {
  passInpEl.type = "password";
  changeToPassType.classList.add("hide-icon");
  changeToTextType.classList.remove("hide-icon");
});
