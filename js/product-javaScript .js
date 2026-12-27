"use strict";

const produtcsSectionEl = document.querySelector(".produtcs-section");

for (let i = 1; i < 5; i++) {
  (async () => {
    try {
      const res = await fetch(
        `https://real-time-amazon-data.p.rapidapi.com/search?query=Cpu&page=${i}&country=US&sort_by=RELEVANCE&product_condition=ALL&is_prime=false&deals_and_discounts=NONE`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key":
              "0e6bb91edcmshf64b77289a6d6eep109d94jsn8774eba1e577",
            "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
          },
        }
      );
      const productData = await res.json();
      productData.data.products.forEach((item) => {
        produtcsSectionEl.innerHTML += `<div class = "card">
    <img src="${item.product_photo}" >
    <h1>${item.product_title}</h1>
    <p>${item.sales_volume}</p>
    <div>
    <h2>${item.product_price}$</h2>
    <button>+</button>
    </div>
    </div>`;
      });
    } catch (error) {
      console.log(error.message);
    }
  })();
}

// humburger menu

const hamburgerMenuBtn = document.querySelector(".hamburger-menu");
const mobileHeaderBoxEl = document.querySelector(".mobile-header-box");
const body = document.querySelector("body");

let isActivheader = false;

hamburgerMenuBtn.addEventListener("click", () => {
  if (isActivheader) {
    mobileHeaderBoxEl.classList.add("hide-item");
    isActivheader = false;
    body.classList.remove("display-none-body");
  } else {
    mobileHeaderBoxEl.classList.remove("hide-item");
    isActivheader = true;
    body.classList.add("display-none-body");
  }
});
