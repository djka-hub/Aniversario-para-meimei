
const scenes = [...document.querySelectorAll(".scene")];

const counter = document.getElementById("chapter-counter");
const progressFill = document.getElementById("progress-fill");
const progressCaption = document.getElementById("progress-caption");
const progressNumber = document.getElementById("progress-number");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const homeLink = document.getElementById("home-link");

let currentScene = 0;

const chapterNames = [
    "PRÓLOGO",
    "CAPÍTULO I",
    "CAPÍTULO II",
    "CAPÍTULO FINAL"
];

// NAVEGACIÓN ENTRE ESCENAS

function showScene(index) {
    currentScene = Math.max(0, Math.min(index, scenes.length - 1));

    scenes.forEach((scene, i) => {
        scene.classList.toggle("active", i === currentScene);
    });

    const name = chapterNames[currentScene] || `CAPÍTULO ${currentScene}`;

    counter.textContent = name;
    progressCaption.textContent = name;

    progressNumber.textContent =
        `${String(currentScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;

    progressFill.style.width =
        `${((currentScene + 1) / scenes.length) * 100}%`;

    previousButton.disabled = currentScene === 0;
    nextButton.disabled = currentScene === scenes.length - 1;
}

document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showScene(currentScene + 1);
    });
});

previousButton.addEventListener("click", () => showScene(currentScene - 1));
nextButton.addEventListener("click", () => showScene(currentScene + 1));
restartButton.addEventListener("click", () => showScene(0));

homeLink.addEventListener("click", event => {
    event.preventDefault();
    showScene(0);
});

// TEXTOS INDEPENDIENTES EN CADA ESCENA

document.querySelectorAll(".scene").forEach(scene => {

    const storySteps = scene.querySelectorAll(".story-step");
    const storyButton = scene.querySelector(".story-next");

    if (storySteps.length === 0 || !storyButton) return;

    let currentStep = 0;

    storyButton.addEventListener("click", () => {

        storySteps[currentStep].classList.remove("active");

        currentStep++;

        if (currentStep >= storySteps.length) {
            currentStep = 0;
        }

        storySteps[currentStep].classList.add("active");

    });

});

// EFECTO PARALLAX

document.querySelectorAll(".scene").forEach(scene => {

    const parallaxImage = scene.querySelector(".parallax-image");

    if (!parallaxImage) return;

    scene.addEventListener("mousemove", event => {

        const rect = scene.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const movement = 16;

        parallaxImage.style.transform =
            `translate(${x * movement}px, ${y * movement}px)`;

    });

    scene.addEventListener("mouseleave", () => {
        parallaxImage.style.transform = "translate(0, 0)";
    });

});

// INICIAR PÁGINA

showScene(0);
// MÚSICA DE FONDO

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

musicButton.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        musicButton.textContent = "♫ Pausar";
    } else {
        music.pause();
        musicButton.textContent = "♫ Música";
    }

});