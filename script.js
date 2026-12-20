(() => {
  const book = document.getElementById("book");
  const pages = [...book.querySelectorAll(".sheet")];
  const dots = [...document.querySelectorAll("#dots span")];
  const counter = document.getElementById("counter");
  const previous = document.getElementById("prev");
  const next = document.getElementById("next");
  const restart = document.getElementById("restart");
  const hint = document.getElementById("hint");
  let current = 0;
  let moving = false;
  const duration = 820;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateUI() {
    counter.innerHTML = String(current + 1).padStart(2, "0") + " <i>/</i> " + String(pages.length).padStart(2, "0");
    dots.forEach((dot, index) => dot.classList.toggle("active", index === current));
    previous.disabled = current === 0;
    next.disabled = current === pages.length - 1;
    hint.textContent = current === 0 ? "Toca la portada para comenzar o desliza para pasar ♡" : "Desliza la página o usa las flechas para leer ♡";
  }

  function turnTo(target) {
    if (moving) return;
    const destination = Math.max(0, Math.min(pages.length - 1, target));
    if (destination === current) return;
    moving = true;
    const forward = destination > current;
    const page = forward ? pages[current] : pages[current - 1];
    if (forward) {
      page.style.zIndex = String(20 + current);
      page.classList.add("flipped");
    } else {
      page.classList.add("turning-back");
      page.classList.remove("flipped");
    }
    current = destination;
    updateUI();

    const finish = () => {
      page.classList.remove("turning-back");
      if (forward) page.style.zIndex = "";
      else page.style.zIndex = "";
      moving = false;
    };
    if (reduced) finish();
    else window.setTimeout(finish, duration);
  }

  previous.addEventListener("click", () => turnTo(current - 1));
  next.addEventListener("click", () => turnTo(current + 1));
  restart.addEventListener("click", () => {
    if (moving) return;
    const goHome = () => {
      if (current > 0) {
        turnTo(current - 1);
        window.setTimeout(goHome, reduced ? 0 : duration + 40);
      }
    };
    goHome();
  });

  book.addEventListener("click", event => {
    if (event.target.closest("button")) return;
    const rect = book.getBoundingClientRect();
    if (event.clientX > rect.left + rect.width * .48) turnTo(current + 1);
    else turnTo(current - 1);
  });

  let startX = 0;
  let startY = 0;
  book.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];
    startX = touch.clientX;
    startY = touch.clientY;
  }, { passive: true });
  book.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) turnTo(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "PageDown") turnTo(current + 1);
    if (event.key === "ArrowLeft" || event.key === "PageUp") turnTo(current - 1);
  });

  updateUI();
})();