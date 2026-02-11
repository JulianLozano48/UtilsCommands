const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setThemeIcon() {
  if (document.documentElement.classList.contains("dark")) {
    themeIcon.innerHTML = "🌙";
  } else {
    themeIcon.innerHTML = "☀️";
  }
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  setThemeIcon();
});

setThemeIcon();
