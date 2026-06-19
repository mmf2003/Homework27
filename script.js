const track = document.getElementById("slider-track");
const slides = document.querySelectorAll(".slide");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

const sliderRotationInterval = 4000;
const sliderWidth = 960;

let currenrSlideIndex = 0;
const totalSlides = slides.length;

function startRotation() {
    setInterval(nextSlide, sliderRotationInterval);
}

function showSlide(idx) {
    track.style.transform = `translateX(-${idx * sliderWidth}px)`;

    updateDots(idx);
}

function nextSlide() {
    currenrSlideIndex =
        currenrSlideIndex >= totalSlides - 1 ? 0 : ++currenrSlideIndex;
    showSlide(currenrSlideIndex);
}

function prevtSlide() {
    currenrSlideIndex =
        currenrSlideIndex <= 0 ? totalSlides - 1 : --currenrSlideIndex;
    showSlide(currenrSlideIndex);
}

function initDots() {
    slides.forEach((slide, index) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        dotsContainer.append(dot);

        dot.addEventListener("click", () => {
            showSlide(index);
        });
    });
}

function updateDots(dotIndex) {
    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot) => dot.classList.remove("active"));

    dots[dotIndex].classList.add("active");
}

//Events
nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevtSlide);

//Initialization
startRotation();
initDots();
updateDots(currenrSlideIndex);
