const FEATURED = [
  { slug: "a-cave-within-a-cave", src: "assets/works/a-cave-within-a-cave/02.jpg" },
  { slug: "ayu-khai-khong-kan-ro", src: "assets/works/ayu-khai-khong-kan-ro/01.jpg" },
  { slug: "passage-of-ruamsarn", src: "assets/works/passage-of-ruamsarn/02.jpg" },
  { slug: "the-woody-blueprint", src: "assets/works/the-woody-blueprint/02.jpg" },
  { slug: "maa-la", src: "assets/works/maa-la/03.jpg" },
  { slug: "kept-behind-the-windows", src: "assets/works/kept-behind-the-windows/03.jpg" },
  { slug: "prelude-pour-une-canopee", src: "assets/works/prelude-pour-une-canopee/06.jpg" },
  { slug: "eulm-tea-atelier", src: "assets/works/eulm-tea-atelier/01.jpg" },
  { slug: "locked-in", src: "assets/works/locked-in/02.jpg" },
  { slug: "out-of-sight-out-of-mind", src: "assets/works/out-of-sight-out-of-mind/09.jpg" },
  { slug: "weightless-moments", src: "assets/works/weightless-moments/01.jpg" },
];
const INTERVAL = 4500;

const feature = document.getElementById("feature");
const stage = document.getElementById("feature-stage");
const prevBtn = document.getElementById("feature-prev");
const nextBtn = document.getElementById("feature-next");
const titleEl = document.getElementById("feature-title");
const detailsEl = document.getElementById("feature-details");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const slides = FEATURED.map((f) => {
  const work = WORKS.find((w) => w.slug === f.slug) || { title: f.slug };
  const img = document.createElement("img");
  img.src = f.src;
  img.alt = work.title;
  stage.append(img);

  img.decode?.().catch(() => {});
  return {
    slug: f.slug,
    img,
    title: work.year ? `${work.title}, ${work.year}` : work.title,
    details: work.details || "",
  };
});

let current = 0;
let timer = null;
let hovering = false;
let captionTimer = null;
const SHIFT = 28;

function setCaption(sl) {
  const href = `works.html#${sl.slug}`;
  stage.href = titleEl.href = href;
  stage.setAttribute("aria-label", `Open ${sl.title}`);
  titleEl.textContent = sl.title;
  detailsEl.textContent = sl.details;
}

function show(i, dir = 1, animate = true) {
  const prev = slides[current];
  current = (i + slides.length) % slides.length;
  const next = slides[current];
  const caption = titleEl.parentElement;

  if (!animate || reduceMotion || prev === next) {
    slides.forEach((sl) => {
      sl.img.classList.toggle("is-current", sl === next);
      sl.img.style.translate = "0 0";
    });
    setCaption(next);
    return;
  }

  next.img.style.transition = "none";
  next.img.style.translate = `${dir * SHIFT}px 0`;
  void next.img.offsetWidth;
  next.img.style.transition = "";
  next.img.style.translate = "0 0";
  next.img.classList.add("is-current");

  prev.img.classList.remove("is-current");
  prev.img.style.translate = `${-dir * SHIFT}px 0`;

  clearTimeout(captionTimer);
  caption.classList.remove("is-in");
  caption.classList.add("is-out");
  captionTimer = setTimeout(() => {
    setCaption(next);
    caption.classList.remove("is-out");
    caption.classList.add("is-in");
    void caption.offsetWidth;
    caption.classList.remove("is-in");
  }, 450);
}

function start() {
  stop();
  if (!reduceMotion && !hovering) timer = setInterval(() => show(current + 1, 1), INTERVAL);
}
function stop() { clearInterval(timer); timer = null; }

prevBtn.addEventListener("click", () => { show(current - 1, -1); start(); });
nextBtn.addEventListener("click", () => { show(current + 1, 1); start(); });

feature.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hovering = true; stop(); } });
feature.addEventListener("pointerleave", () => { hovering = false; start(); });

feature.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { show(current - 1, -1); start(); }
  if (e.key === "ArrowRight") { show(current + 1, 1); start(); }
});

let touchX = null;
let swiped = false;
stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; swiped = false; }, { passive: true });
stage.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 40) {
    swiped = true;
    show(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    start();
  }
});
stage.addEventListener("click", (e) => { if (swiped) { e.preventDefault(); swiped = false; } });

document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

show(0, 1, false);

const intro = document.getElementById("intro");
function endIntro() {
  if (!document.documentElement.classList.contains("show-intro")) return;
  try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
  intro.classList.add("is-done");
  setTimeout(() => {
    document.documentElement.classList.remove("show-intro");
    intro.classList.remove("is-done", "is-visible");
    start();
  }, reduceMotion ? 0 : 1000);
}
if (intro && document.documentElement.classList.contains("show-intro")) {
  if (/[?&]intro\b/.test(location.search)) history.replaceState(null, "", location.pathname);
  requestAnimationFrame(() => requestAnimationFrame(() => intro.classList.add("is-visible")));
  const hold = setTimeout(endIntro, reduceMotion ? 1500 : 3800);
  intro.addEventListener("click", () => { clearTimeout(hold); endIntro(); });
  document.addEventListener("keydown", () => { clearTimeout(hold); endIntro(); }, { once: true });
} else {
  start();
}
