(() => {
  const pages = [...document.querySelectorAll(".page")];
  const dots = [...document.querySelectorAll(".dot")];
  const counter = document.getElementById("counter");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const restart = document.getElementById("restart");
  let current = 0;

  function showPage(index) {
    current = Math.max(0, Math.min(pages.length - 1, index));
    pages.forEach((page, i) => {
      page.classList.toggle("active", i === current);
      page.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    dots.forEach((dot, i) => dot.classList.toggle("current", i === current));
    counter.textContent = String(current + 1).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0");
    prev.disabled = current === 0;
    next.disabled = current === pages.length - 1;
  }

  prev.addEventListener("click", () => showPage(current - 1));
  next.addEventListener("click", () => showPage(current + 1));
  document.querySelector(".open-button").addEventListener("click", () => showPage(1));
  restart.addEventListener("click", () => showPage(0));

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") showPage(current + 1);
    if (event.key === "ArrowLeft") showPage(current - 1);
  });

  let touchStart = 0;
  document.querySelector(".album").addEventListener("touchstart", event => {
    touchStart = event.changedTouches[0].clientX;
  }, {passive:true});
  document.querySelector(".album").addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 55) showPage(current + (delta < 0 ? 1 : -1));
  }, {passive:true});

  showPage(0);
})();