let getPhoto = document.getElementById("photo");

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-01.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 1500);

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-02.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 4000);

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-03.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 7000);

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-04.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 10000);

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-05.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 13000);

setTimeout(() => {
    getPhoto.innerHTML = `<img src="../../public/Images/Banner+Hero/hero-06.jpg" alt="madrasha-img"
          class="w-full h-64 md:h-[500px] object-cover rounded-lg shadow-md" />`;
}, 16000);

// creator section start

// let getCreator = document.getElementById("creator");

// setTimeout(() => {
//   getCreator.innerHTML = `<img src="public/images/tamim.jpeg" alt="principal-img"
//                 class="my-4 w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow" />`;
// }, 0);

// setTimeout(() => {
//   getCreator.innerHTML = `<img src="public/images/anwar.jpeg" alt="principal-img"
//                 class="my-4 w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow" />`;
// }, 2000);

// setTimeout(() => {
//   getCreator.innerHTML = `<img src="public/images/maruf.jpeg" alt="principal-img"
//                 class="my-4 w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow" />`;
// }, 4000);

// setTimeout(() => {
//   getCreator.innerHTML = `<img src="public/images/siam.jpeg" alt="principal-img"
//                 class="my-4 w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow" />`;
// }, 6000);

// setTimeout(() => {
//   getCreator.innerHTML = `<img src="public/images/jubayerSir.jpeg" alt="principal-img"
//                 class="my-4 w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow" />`;
// }, 8000)

// console.log(getCreator.innerHTML);

import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
    duration: 1000,
    once: true,
});
// creator section end