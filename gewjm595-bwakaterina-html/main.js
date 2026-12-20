import "./style.css";

new Swiper(".swiper", {
  loop: true,

  slidesPerView: "auto",
  spaceBetween: 20,
});

new Swiper(".swiper-full", {
  loop: true,

  slidesPerView: "auto",
  pagination: {
    el: ".swiper-pagination",
  },
});

const modals = document.querySelectorAll("a[href^='#modal']");
modals.forEach((element) => {
  element.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("modal").classList.toggle("hidden");
    document.getElementById("modal").classList.toggle("flex");
  });
});

const modalsClose = document.querySelectorAll("a[href^='#close-modal']");
modalsClose.forEach((element) => {
  element.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("modal").classList.toggle("hidden");
    document.getElementById("modal").classList.toggle("flex");
  });
});
