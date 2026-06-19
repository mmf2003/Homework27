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

// Desktop Event listeners
nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevtSlide);

//Mobile

let startX = 0;
let isMoving = false;

track.addEventListener("touchstart", (event) => {
    if (event.touches > 1) {
        return;
    }
    startX = event.touches[0].clientX;
    isMoving = true;
});

track.addEventListener("touchmove", (event) => {
    if (!isMoving) return;

    const dx = event.touches[0].clientX - startX;

    track.style.transform = `translateX(${-currenrSlideIndex * sliderWidth + dx}px)`;
});

track.addEventListener("touchend", (event) => {
    if (!isMoving) return;

    isMoving = false;

    const endX = event.changedTouches[0].clientX;

    const dx = endX - startX;

    if (dx > 200) {
        prevtSlide();
    } else if (dx < -200) {
        nextSlide();
    } else {
        showSlide(currenrSlideIndex);
    }
});

//keyboard touches
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
        nextSlide();
    }

    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
        prevtSlide();
    }
});

//Initialization
startRotation();
initDots();
updateDots(currenrSlideIndex);
