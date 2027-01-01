
// ==============================
// NEW YEAR 2027 LETTER WEBSITE
// ==============================

// Get website elements

const scene = document.getElementById("scene");

const envelope = document.getElementById("envelopeArea");

const hint = document.getElementById("hint");


// ==============================
// OPEN THE LETTER
// ==============================

function openLetter() {

    // Prevent opening multiple times

    if (scene.classList.contains("open")) {
        return;
    }

    // Start envelope opening animation

    scene.classList.add("open");

    // Hide tap instruction

    hint.style.opacity = "0";

    // Launch colorful confetti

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

        // Random horizontal position

        piece.style.left = Math.random() * 100 + "%";

        // Random color

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        // Random falling speed

        piece.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        // Random starting delay

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        // Add to website

        scene.appendChild(piece);

        // Remove after animation

        setTimeout(() => {
            piece.remove();
        }, 7000);

    }

}


// ==============================
// ENVELOPE CLICK EVENT
// ==============================

envelope.addEventListener("click", openLetter);


// Also allow keyboard opening

envelope.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openLetter();

    }

});
