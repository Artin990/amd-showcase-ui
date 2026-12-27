"use strict";

// open header by click

const sectionOPenHeaderEl = document.querySelector(".open-heder");
const productsCategoryHeaderBox = document.querySelector(
  ".products-categorys-header-menu"
);
const boxItemInIeaderEl = document.querySelectorAll(".item-in-header");
const productsCategorysinOpenBox = document.querySelectorAll(
  ".products-categorys-header-menu ul li"
);
const productsEl = document.querySelector(".products");
const headerEl = document.querySelector("header");

let activeHeaderMenu = false;

productsEl.addEventListener("click", () => {
  for (let i = 0; i < boxItemInIeaderEl.length; i++) {
    boxItemInIeaderEl[i].classList.add("hide-item");
  }
  for (let i = 0; i < productsCategorysinOpenBox.length; i++) {
    productsCategorysinOpenBox[i].classList.remove("select-header-item");
  }
  productsCategorysinOpenBox[0].classList.add("select-header-item");
  boxItemInIeaderEl[0].classList.remove("hide-item");
  if (activeHeaderMenu) {
    sectionOPenHeaderEl.classList.add("hide-item");
    activeHeaderMenu = false;
  } else {
    sectionOPenHeaderEl.classList.remove("hide-item");
    activeHeaderMenu = true;
  }
});

productsCategorysinOpenBox.forEach((item, index) =>
  item.addEventListener("click", () => {
    for (let i = 0; i < productsCategorysinOpenBox.length; i++) {
      productsCategorysinOpenBox[i].classList.remove("select-header-item");
      boxItemInIeaderEl[i].classList.add("hide-item");
    }
    boxItemInIeaderEl[index].classList.remove("hide-item");
    item.classList.add("select-header-item");
  })
);

// open login and register box
const loginAndRegisterBoxEl = document.querySelector(".log-in-or-register");
const profileIconeEl = document.querySelector(".bx-user");

let isActivLoginBox = false;

profileIconeEl.addEventListener("click", () => {
  if (isActivLoginBox) {
    loginAndRegisterBoxEl.classList.add("hide-item");
    isActivLoginBox = false;
  } else {
    loginAndRegisterBoxEl.classList.remove("hide-item");
    isActivLoginBox = true;
  }
});

// next and prive top slider

const sliderboxsEl = document.querySelectorAll(".slider-box");
const nextBtn = document.querySelector(".next");
const priveBtn = document.querySelector(".prive");
const progresssEl = document.querySelectorAll(".slider-box progress");

let counter = 0;
let timerInProgress;

const goToNextSchool = () => {
  sliderboxsEl[counter].classList.remove("show-slid");
  counter++;
  if (counter > sliderboxsEl.length - 1) {
    counter = 0;
  }
  sliderboxsEl[counter].classList.add("show-slid");
  startTimer(progresssEl[counter]);
};

const startTimer = (progress) => {
  progress.value = 0;
  timerInProgress = setInterval(() => {
    progress.value++;
    if (progress.value >= 1000) {
      clearInterval(timerInProgress);
      goToNextSchool();
    }
  }, 3);
};
startTimer(progresssEl[counter]);

nextBtn.addEventListener("click", () => {
  clearInterval(timerInProgress);
  sliderboxsEl[counter].classList.remove("show-slid");
  counter++;
  if (counter > sliderboxsEl.length - 1) {
    counter = 0;
  }
  sliderboxsEl[counter].classList.add("show-slid");
  startTimer(progresssEl[counter]);
});

priveBtn.addEventListener("click", () => {
  clearInterval(timerInProgress);
  sliderboxsEl[counter].classList.remove("show-slid");
  counter--;
  if (counter < 0) {
    counter = sliderboxsEl.length - 1;
  }
  sliderboxsEl[counter].classList.add("show-slid");
  startTimer(progresssEl[counter]);
});

// auto show in 80% of the window width

const comprehensiveSectionEl = document.querySelector(".comprehensive");

window.addEventListener("scroll", () => {
  const scrollWidth = window.innerHeight * 0.8;
  const top = comprehensiveSectionEl.getBoundingClientRect().top;

  if (top < scrollWidth) {
    comprehensiveSectionEl.classList.add("hide-section");
  } else {
    comprehensiveSectionEl.classList.remove("hide-section");
  }
});

// comprehensive slider

const priveBtnInComprehensive = document.querySelector(
  ".btn-l-comprehensive-slider"
);
const nextBtnInComprehensive = document.querySelector(
  ".btn-r-comprehensive-slider"
);
const sliderComprehensiveBoxsEl = document.querySelectorAll(
  ".box-comprehensive-slider"
);

let startIndexComprehensive = 0;
const activeBoxComprehensive = 4;

nextBtnInComprehensive.addEventListener("click", () => {
  startIndexComprehensive++;
  if (
    startIndexComprehensive + activeBoxComprehensive >
    sliderComprehensiveBoxsEl.length
  ) {
    startIndexComprehensive = 0;
  }
  sliderComprehensiveBoxsEl.forEach((box, index) => {
    if (
      index >= startIndexComprehensive &&
      index < startIndexComprehensive + activeBoxComprehensive
    ) {
      box.classList.remove("hide-item");
    } else {
      box.classList.add("hide-item");
    }
  });
});

priveBtnInComprehensive.addEventListener("click", () => {
  startIndexComprehensive--;
  if (startIndexComprehensive < 0) {
    startIndexComprehensive =
      sliderComprehensiveBoxsEl.length - activeBoxComprehensive;
  }
  sliderComprehensiveBoxsEl.forEach((box, index) => {
    if (
      index >= startIndexComprehensive &&
      index < startIndexComprehensive + activeBoxComprehensive
    ) {
      box.classList.remove("hide-item");
    } else {
      box.classList.add("hide-item");
    }
  });
});

// Latest News slider

const boxsNewsSlider = document.querySelectorAll(".box-news-slider");
const nextBtnInNews = document.querySelector(".btn-r-news-slider");
const priveBtnInNews = document.querySelector(".btn-l-news-slider");

let startIndexNews = 0;
const activeBoxNews = 4;

nextBtnInNews.addEventListener("click", () => {
  startIndexNews++;
  if (startIndexNews + activeBoxNews > boxsNewsSlider.length) {
    startIndexNews = 0;
  }
  boxsNewsSlider.forEach((box, index) => {
    if (index >= startIndexNews && index < startIndexNews + activeBoxNews) {
      box.classList.remove("hide-item");
    } else {
      box.classList.add("hide-item");
    }
  });
});

priveBtnInNews.addEventListener("click", () => {
  startIndexNews--;
  if (startIndexNews < 0) {
    startIndexNews = boxsNewsSlider.length - activeBoxNews;
  }
  boxsNewsSlider.forEach((box, index) => {
    if (index >= startIndexNews && index < startIndexNews + activeBoxNews) {
      box.classList.remove("hide-item");
    } else {
      box.classList.add("hide-item");
    }
  });
});

// mobile header box

const mobileHeaderBox = document.querySelector(".mobile-header-box");
const btnOpenMobileHeader = document.querySelector(".hamburger-menu");
const body = document.querySelector("body");

let isActivheader = false;

btnOpenMobileHeader.addEventListener("click", () => {
  if (isActivheader) {
    mobileHeaderBox.classList.add("hide-item");
    isActivheader = false;
    body.classList.remove("display-none-body");
  } else {
    mobileHeaderBox.classList.remove("hide-item");
    isActivheader = true;
    body.classList.add("display-none-body");
  }
});

// mobile header box by click

const liOnMobileSize = document.querySelector(".products-mobile-size > h3 ");
const arrowInHeader = document.querySelector(".products-mobile-size > h3 > i");
const allItemInMobileHeader = document.querySelector(
  ".all-item-in-mobile-header"
);
const linksBoxsProcessors = document.querySelector(
  ".item-in-header-mobile-processors"
);
const linksBoxsAccelerators = document.querySelector(
  ".item-in-header-mobile-accelerators"
);
const linksBoxsGraphics = document.querySelector(
  ".item-in-header-mobile-graphics"
);
const linksBoxsAdaptive = document.querySelector(
  ".item-in-header-mobile-adaptive"
);
const linksBoxsSoftware = document.querySelector(
  ".item-in-header-mobile-software"
);

let isActivheaderMenu = false;

liOnMobileSize.addEventListener("click", () => {
  if (isActivheaderMenu) {
    allItemInMobileHeader.classList.add("hide-item");
    arrowInHeader.classList.remove("deg");
    isActivheaderMenu = false;
    linksBoxsProcessors.classList.add("hide-item");
    linksBoxsAccelerators.classList.add("hide-item");
    linksBoxsGraphics.classList.add("hide-item");
    linksBoxsAdaptive.classList.add("hide-item");
    linksBoxsSoftware.classList.add("hide-item");
  } else {
    allItemInMobileHeader.classList.remove("hide-item");
    isActivheaderMenu = true;
    arrowInHeader.classList.add("deg");
  }
});

const processorsEl = document.querySelector(".processors");

let isActivDivheaderProcessors = false;

processorsEl.addEventListener("click", () => {
  linksBoxsAccelerators.classList.add("hide-item");
  linksBoxsGraphics.classList.add("hide-item");
  linksBoxsAdaptive.classList.add("hide-item");
  linksBoxsSoftware.classList.add("hide-item");
  if (isActivDivheaderProcessors) {
    linksBoxsProcessors.classList.add("hide-item");
    isActivDivheaderProcessors = false;
  } else {
    linksBoxsProcessors.classList.remove("hide-item");
    isActivDivheaderProcessors = true;
  }
});

const acceleratorsEl = document.querySelector(".accelerators");

let isActivDivheaderAccelerators = false;

acceleratorsEl.addEventListener("click", () => {
  linksBoxsProcessors.classList.add("hide-item");
  linksBoxsGraphics.classList.add("hide-item");
  linksBoxsAdaptive.classList.add("hide-item");
  linksBoxsSoftware.classList.add("hide-item");
  if (isActivDivheaderAccelerators) {
    linksBoxsAccelerators.classList.add("hide-item");
    isActivDivheaderAccelerators = false;
  } else {
    linksBoxsAccelerators.classList.remove("hide-item");
    isActivDivheaderAccelerators = true;
  }
});

const graphicsEl = document.querySelector(".graphics");

let isActivDivheaderGraphics = false;

graphicsEl.addEventListener("click", () => {
  linksBoxsProcessors.classList.add("hide-item");
  linksBoxsAccelerators.classList.add("hide-item");
  linksBoxsAdaptive.classList.add("hide-item");
  linksBoxsSoftware.classList.add("hide-item");
  if (isActivDivheaderGraphics) {
    linksBoxsGraphics.classList.add("hide-item");
    isActivDivheaderGraphics = false;
  } else {
    linksBoxsGraphics.classList.remove("hide-item");
    isActivDivheaderGraphics = true;
  }
});

const adaptiveEl = document.querySelector(".adaptive");

let isActivDivheaderAdaptive = false;

adaptiveEl.addEventListener("click", () => {
  linksBoxsProcessors.classList.add("hide-item");
  linksBoxsAccelerators.classList.add("hide-item");
  linksBoxsGraphics.classList.add("hide-item");
  linksBoxsSoftware.classList.add("hide-item");
  if (isActivDivheaderAdaptive) {
    linksBoxsAdaptive.classList.add("hide-item");
    isActivDivheaderAdaptive = false;
  } else {
    linksBoxsAdaptive.classList.remove("hide-item");
    isActivDivheaderAdaptive = true;
  }
});

const softwareEl = document.querySelector(".software");

let isActivDivheaderSoftware = false;

softwareEl.addEventListener("click", () => {
  linksBoxsProcessors.classList.add("hide-item");
  linksBoxsAccelerators.classList.add("hide-item");
  linksBoxsGraphics.classList.add("hide-item");
  linksBoxsAdaptive.classList.add("hide-item");
  if (isActivDivheaderSoftware) {
    linksBoxsSoftware.classList.add("hide-item");
    isActivDivheaderSoftware = false;
  } else {
    linksBoxsSoftware.classList.remove("hide-item");
    isActivDivheaderSoftware = true;
  }
});
