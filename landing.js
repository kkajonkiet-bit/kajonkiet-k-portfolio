// ============================================================
//  HOME — selected projects slideshow.
//  Each entry: the project's slug (from works-data.js) and the photo
//  to show. Photos keep their own proportions (portrait, landscape or
//  square). The caption (title, year, details) comes from works-data.js.
// ============================================================

const FEATURED = [
  { slug: "a-cave-within-a-cave", src: "assets/works/a-cave-within-a-cave/02.jpg" },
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
const INTERVAL = 4500; // ms between slides

// ------------------------------------------------------------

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
  // decode every photo up front so a slide never flashes empty when it comes in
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

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.img.classList.toggle("is-current", k === current));
  const s = slides[current];
  const href = `works.html#${s.slug}`;
  stage.href = titleEl.href = href;
  stage.setAttribute("aria-label", `Open ${s.title}`);
  titleEl.textContent = s.title;
  detailsEl.textContent = s.details;
}

function start() {
  stop();
  if (!reduceMotion && !hovering) timer = setInterval(() => show(current + 1), INTERVAL);
}
function stop() { clearInterval(timer); timer = null; }

prevBtn.addEventListener("click", () => { show(current - 1); start(); });
nextBtn.addEventListener("click", () => { show(current + 1); start(); });

// pause while the pointer is over the slideshow
feature.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hovering = true; stop(); } });
feature.addEventListener("pointerleave", () => { hovering = false; start(); });

// keyboard: arrows switch while the slideshow has focus
feature.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { show(current - 1); start(); }
  if (e.key === "ArrowRight") { show(current + 1); start(); }
});

// touch: swipe left / right on the photo (a swipe doesn't open the project)
let touchX = null;
let swiped = false;
stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; swiped = false; }, { passive: true });
stage.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 40) {
    swiped = true;
    show(current + (dx < 0 ? 1 : -1));
    start();
  }
});
stage.addEventListener("click", (e) => { if (swiped) { e.preventDefault(); swiped = false; } });

document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

show(0);
start();
