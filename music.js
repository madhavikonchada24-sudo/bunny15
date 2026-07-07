// ===============================
// Background Music
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function toggleMusic() {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸️ Pause Music";
    } else {
        music.pause();
        musicBtn.innerHTML = "▶️ Play Music";
    }

}

// ===============================
// Floating Hearts, Balloons,
// Confetti & Sparkles
// ===============================

const heartsContainer = document.getElementById("hearts-container");

const items = [
    "❤️",
    "💖",
    "💕",
    "🎈",
    "🎉",
    "✨",
    "🌸",
    "💝",
    "🩵",
    "🖤",
    "💕",
    "🐣"
];

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML =
        items[Math.floor(Math.random() * items.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (20 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

// Create one every 300ms
setInterval(createHeart, 300);