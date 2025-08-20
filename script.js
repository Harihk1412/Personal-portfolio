
const text = "Harikrishna — Software Engineer";
const speed = 80;
let idx = 0;

function type() {
  const el = document.getElementById("typeText");
  if (!el) return;
  if (idx <= text.length) {
    el.innerHTML = text.slice(0, idx) + '<span class="caret">|</span>';
    idx++;
    setTimeout(type, speed);
  } else {
    // blink caret
    setInterval(() => {
      const caret = document.querySelector(".caret");
      if (caret) caret.style.visibility = caret.style.visibility === "hidden" ? "visible" : "hidden";
    }, 500);
  }
}
type();

// year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// smooth scroll for nav links
document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if(!id || id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
      history.replaceState(null, "", id);
    }
  });
});
