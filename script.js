
// ==============================
// NEW YEAR 2027 LETTER WEBSITE
// ==============================

const scene = document.getElementById("scene");
const envelope = document.getElementById("envelopeArea");
const hint = document.getElementById("hint");


// ==============================
// OPEN THE ENVELOPE
// ==============================

function openLetter() {

    if (scene.classList.contains("open")) {
        return;
    }

    scene.classList.add("open");

    hint.style.opacity = "0";

    createConfetti();
}


// ==============================
// CONFETTI EXPLOSION
// ==============================

function createConfetti() {

    const colors = [
        "#ff83ad",
        "#b9a2ff",
        "#8edcf0",
        "#ffd66e",
        "#a8dfb0",
        "#ffb5d1",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        scene.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 7000);
    }
}


// ==============================
// ENVELOPE CLICK
// ==============================

envelope.addEventListener("click", openLetter);


// Keyboard support

envelope.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openLetter();
    }
});



// ==============================
// SECOND SLIDE NAVIGATION
// ==============================

const nextBtn = document.getElementById("nextBtn");
const firstLetter = document.getElementById("letter");
const secondSlide = document.getElementById("secondSlide");

if (nextBtn && firstLetter && secondSlide) {

    nextBtn.addEventListener("click", function() {

        // Hide first letter
        firstLetter.style.display = "none";

        // Change scene layout
        scene.classList.add("second-open");

        // Show second slide
        secondSlide.classList.add("show");

        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

