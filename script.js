const heroTrack = document.querySelector(".hero-track");

const totalSlides = 7;

let currentSlide = 0;

setInterval(() => {

    currentSlide++;

    heroTrack.style.transform =
    `translateX(-${currentSlide * (100 / totalSlides)}%)`;

    if (currentSlide === totalSlides - 1) {

        setTimeout(() => {

            heroTrack.style.transform = "none";

            currentSlide = 0;

            heroTrack.style.transform = "translateX(0)";
            heroTrack.offsetHeight;

            heroTrack.style.transition = "transform 1s ease-in-out";
        }, 1000);
    }
}, 5000);