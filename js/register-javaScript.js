"use strict";

// createAccount by fetch

const emailInpEl = document.querySelector(".email-inp");
const nameInpEl = document.querySelector(".name-inp");
const passwordInpEl = document.querySelector(".password-inp");
const registerformEl = document.querySelector(".register-form");
const successRegisterBoxEl = document.querySelector(".success-register");
const RegisterBoxEl = document.querySelector(".register-box");
const registerBtn = document.querySelector(".submit-btn");

registerformEl.addEventListener("submit", async (e) => {
  registerBtn.textContent = "please wait";
  e.preventDefault();
  const user = {
    name: nameInpEl.value,
    email: emailInpEl.value,
    password: passwordInpEl.value,
  };

  try {
    const res = await fetch("https://fakestoreapi.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (res.ok) {
      RegisterBoxEl.classList.add("hide-item");
      successRegisterBoxEl.classList.remove("hide-item");
    }
    const data = await res.json();
    console.log(data);
    localStorage.setItem("user", JSON.stringify(user));
  } catch (error) {
    console.log(error.message);
  }
  registerBtn.textContent = "register";
  emailInpEl.value = "";
  passwordInpEl.value = "";
  nameInpEl.value = "";
});

// use regex code in input

const conditionEl = document.querySelectorAll(".condition");

const passSmallLettersRegex = /(?=.*?[a-z])/;
const passCapitalLettersRegex = /(?=.*?[A-Z])/;
const passNumberOfCharactersRegex = /.{6,}/;
const passNumbersRegex = /(?=.*?[0-9])/;

passwordInpEl.addEventListener("input", () => {
  registerBtn.disabled = true;

  if (
    passSmallLettersRegex.test(passwordInpEl.value) &&
    passCapitalLettersRegex.test(passwordInpEl.value) &&
    passNumberOfCharactersRegex.test(passwordInpEl.value) &&
    passNumbersRegex.test(passwordInpEl.value)
  ) {
    registerBtn.disabled = false;
    registerBtn.classList.add("submit-btn-dis");
  } else {
    registerBtn.classList.remove("submit-btn-dis");
    registerBtn.disabled = true;
  }

  if (passSmallLettersRegex.test(passwordInpEl.value)) {
    conditionEl[0].classList.remove("not-ok-condition");
    conditionEl[0].classList.add("ok-condition");
  } else {
    conditionEl[0].classList.add("not-ok-condition");
    conditionEl[0].classList.remove("ok-condition");
  }

  if (passCapitalLettersRegex.test(passwordInpEl.value)) {
    conditionEl[1].classList.remove("not-ok-condition");
    conditionEl[1].classList.add("ok-condition");
  } else {
    conditionEl[1].classList.add("not-ok-condition");
    conditionEl[1].classList.remove("ok-condition");
  }

  if (passNumberOfCharactersRegex.test(passwordInpEl.value)) {
    conditionEl[2].classList.remove("not-ok-condition");
    conditionEl[2].classList.add("ok-condition");
  } else {
    conditionEl[2].classList.add("not-ok-condition");
    conditionEl[2].classList.remove("ok-condition");
  }

  if (passNumbersRegex.test(passwordInpEl.value)) {
    conditionEl[3].classList.remove("not-ok-condition");
    conditionEl[3].classList.add("ok-condition");
  } else {
    conditionEl[3].classList.add("not-ok-condition");
    conditionEl[3].classList.remove("ok-condition");
  }
});

//change password input type

const changeToPassType = document.querySelector(".bx-low-vision");
const changeToTextType = document.querySelector(".bx-show-alt");

changeToTextType.addEventListener("click", () => {
  passwordInpEl.type = "text";
  changeToTextType.classList.add("hide-icon");
  changeToPassType.classList.remove("hide-icon");
});

changeToPassType.addEventListener("click", () => {
  passwordInpEl.type = "password";
  changeToPassType.classList.add("hide-icon");
  changeToTextType.classList.remove("hide-icon");
});

// password generator

const generatorBtn = document.querySelector(".generator");

const passwordCharacters = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "+",
  "-",
  "=",
  "[",
  "]",
  "{",
  "}",
  "|",
  ";",
  ":",
  ",",
  ".",
  "<",
  ">",
  "?",
  "/",
  "~",
  "`",
];

let randomWordsmall = Math.trunc(Math.random() * 25 + 1);
let randomWordcaptall = Math.trunc(Math.random() * 25 + 26);
let randomNumbers = Math.trunc(Math.random() * 10 + 51);
let randomIndecOfCharactersOne = Math.trunc(Math.random() * 90 + 1);
let randomIndecOfCharactersTwo = Math.trunc(Math.random() * 90 + 1);
let randomIndecOfCharactersThree = Math.trunc(Math.random() * 90 + 1);
let randomIndecOfCharactersFour = Math.trunc(Math.random() * 90 + 1);
let randomIndecOfCharactersFive = Math.trunc(Math.random() * 90 + 1);

generatorBtn.addEventListener("click", () => {
  passwordInpEl.value = "";
  passwordInpEl.value = `${passwordCharacters[randomIndecOfCharactersOne]}${passwordCharacters[randomWordsmall]}${passwordCharacters[randomWordcaptall]}${passwordCharacters[randomNumbers]}${passwordCharacters[randomIndecOfCharactersTwo]}${passwordCharacters[randomIndecOfCharactersThree]}${passwordCharacters[randomIndecOfCharactersFour]}${passwordCharacters[randomIndecOfCharactersFive]}`;
  generatorBtn.disabled = true;
  conditionEl.forEach((item) => {
    item.classList.remove("not-ok-condition");
    item.classList.add("ok-condition");
  });
});
registerBtn.disabled = false;
registerBtn.classList.remove("submit-btn-dis");
