const vibes = [
    "You are a limited edition. Remember that.",
    "Sending a high-five your way. ✋",
    "Your bed is currently missing you.",
    "Today was a chapter, not the whole book.",
    "Fact: You've survived 100% of your hardest days so far."
];

const magicBtn = document.getElementById('magicBtn');
const display = document.getElementById('message-display');
const burnBtn = document.getElementById('burnBtn');
const input = document.getElementById('bad-thought');
const breathText = document.getElementById('breath-text');

// Logic for the breathing prompt
let breatheIn = true;
setInterval(() => {
    breathText.innerText = breatheIn ? "Inhale..." : "Exhale...";
    breathText.style.color = breatheIn ? "#fff" : "#2c3e50";
    breatheIn = !breatheIn;
}, 4000);

// Magic Vibe Generator
magicBtn.addEventListener('click', () => {
    const randomVibe = vibes[Math.floor(Math.random() * vibes.length)];
    display.innerText = randomVibe;
    display.style.animation = "none";
    void display.offsetWidth; // Trigger reflow for animation
    display.style.animation = "fadeIn 1s";
});

// The "Burn" effect
burnBtn.addEventListener('click', () => {
    if(input.value.trim() !== "") {
        input.style.transition = "1s";
        input.style.transform = "scale(0) rotate(360deg)";
        input.style.opacity = "0";
        
        setTimeout(() => {
            input.value = "";
            input.style.transform = "scale(1) rotate(0deg)";
            input.style.opacity = "1";
            alert("Gone. Ashes. Let's move on. ✨");
        }, 1000);
    }
});