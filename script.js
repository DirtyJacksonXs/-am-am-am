(() => {
  const pages = [...document.querySelectorAll(".page")];
  const dots = [...document.querySelectorAll(".dot")];
  const counter = document.getElementById("counter");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const restart = document.getElementById("restart");
  const album = document.getElementById("album");
  let current = 0;
  let busy = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showPage(index) {
    const target = Math.max(0, Math.min(pages.length - 1, index));
    if (target === current || busy) return;
    const oldPage = pages[current];
    const newPage = pages[target];
    const direction = target > current ? "forward" : "backward";
    busy = true;

    newPage.classList.add("active", direction === "forward" ? "turn-forward" : "turn-backward");
    newPage.setAttribute("aria-hidden", "false");
    oldPage.setAttribute("aria-hidden", "true");
    current = target;

    dots.forEach((dot, i) => dot.classList.toggle("current", i === current));
    counter.textContent = String(current + 1).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0");
    prev.disabled = current === 0;
    next.disabled = current === pages.length - 1;

    const finish = () => {
      newPage.classList.remove("turn-forward", "turn-backward");
      oldPage.classList.remove("active");
      busy = false;
    };
    if (reducedMotion) finish();
    else newPage.addEventListener("animationend", finish, { once: true });
  }

  prev.addEventListener("click", () => showPage(current - 1));
  next.addEventListener("click", () => showPage(current + 1));
  document.querySelector(".open-button").addEventListener("click", () => showPage(1));
  restart.addEventListener("click", () => showPage(0));

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "PageDown") showPage(current + 1);
    if (event.key === "ArrowLeft" || event.key === "PageUp") showPage(current - 1);
  });

  let touchStartX = 0;
  let touchStartY = 0;
  album.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  album.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      showPage(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  showPage(0);
})();