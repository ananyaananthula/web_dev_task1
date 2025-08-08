// Typing effect
const text = "Ananya";
let i = 0;
const target = document.getElementById("typed-text");

function type() {
  if (i < text.length) {
    target.textContent += text[i];
    i++;
    setTimeout(type, 150);
  }
}

type();

// Theme Toggle
const toggle = document.getElementById("theme-toggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
};

// Friendly contact message
function contactMe() {
  alert("Thanks for stopping by! 💌 You can email me at jane@example.com");
}
