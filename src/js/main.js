"use strict";
console.log("hello from js/main.js");
document.addEventListener("DOMContentLoaded", function () {
  let swiper = new Swiper(".customersSwiper", {
    loop: false,
    slidesPerView: 3,
    direction: "horizontal",
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true, // позволяет кликать по точкам
    },
    on: {
      init: handleSlideState,
    },
  });
  function handleSlideState() {
    // Удаляем класс со всех слайдов
    document.querySelectorAll(".swiper-slide").forEach((slide) => {
      slide.classList.remove("scaled");
    });
    // Добавляем класс к следующему слайду
    const nextSlide = document.querySelector(".swiper-slide.swiper-slide-next");
    if (nextSlide) {
      nextSlide.classList.add("scaled");
      console.log("Класс scaled добавлен к следующему слайду");
    } else {
      console.log("Следующий слайд не найден");
    }
  }

  // Добавляем класс при инициализации
  // swiper.on("init", () => {
  //   const nextSlide = swiper.slides[swiper.activeIndex + 1];
  //   if (nextSlide) {
  //     nextSlide.classList.add("scaled");
  //   }
  // });
  swiper.on("slideChange", () => {
    const nextSlide = swiper.slides[swiper.activeIndex + 1];
    if (nextSlide) {
      nextSlide.classList.add("scaled");
    }
  });
  setTimeout(handleSlideState, 300);
});
