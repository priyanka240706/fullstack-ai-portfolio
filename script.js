document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

const darkMode = document.querySelector(".dark-mode");
const body = document.querySelector("body");
const footer = document.querySelector("footer");

darkMode.addEventListener("click", () => {
  // If body has bg-light, switch to bg-dark
  if (body.classList.contains("bg-light")) {
    body.classList.remove("bg-light");
    body.classList.add("bg-dark");
    footer.classList.remove("bg-dark");
    footer.classList.add("bg-light");
    footer.classList.remove("text-white");
    footer.classList.add("text-dark");
  } else {
    // Switch back to light mode
    body.classList.remove("bg-dark");
    body.classList.add("bg-light");
    footer.classList.remove("bg-light");
    footer.classList.add("bg-dark");
    footer.classList.remove("text-dark");
    footer.classList.add("text-white");
  }
});