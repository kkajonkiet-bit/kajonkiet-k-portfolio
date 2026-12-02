const head = document.getElementById("site-head");
const nameBtn = head.querySelector(".site-name");

function setOpen(open) {
  head.classList.toggle("is-open", open);
  nameBtn.setAttribute("aria-expanded", String(open));
}

nameBtn.addEventListener("click", () => setOpen(!head.classList.contains("is-open")));

nameBtn.addEventListener("dblclick", () => {
  setOpen(false);
  location.href = "index.html?intro";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && head.classList.contains("is-open")) {
    setOpen(false);
    nameBtn.focus();
  }
});

document.addEventListener("click", (e) => {
  if (!head.contains(e.target)) setOpen(false);
});

const slashes = head.querySelector(".slashes");
const SLASHES = slashes.textContent;
const NOISE = "/\\|_-";
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastFact = -1;
let anim = null;

function morph(to, done) {
  cancelAnimationFrame(anim);
  const from = slashes.textContent;
  const len = Math.max(from.length, to.length);
  const a = from.padStart(len, " "), b = to.padStart(len, " ");
  if (calm) { slashes.textContent = to; done?.(); return; }
  const start = performance.now(), dur = 650;
  const step = (now) => {
    const t = Math.min(1, (now - start) / dur);
    let out = "";
    for (let i = 0; i < len; i++) {
      const at = i / len;
      if (t >= at + 0.25) out += b[i];
      else if (t >= at) out += NOISE[Math.floor(Math.random() * NOISE.length)];
      else out += a[i];
    }
    slashes.textContent = out.trimStart();
    if (t < 1) anim = requestAnimationFrame(step);
    else { slashes.textContent = to; done?.(); }
  };
  anim = requestAnimationFrame(step);
}

if (slashes && slashes.tagName === "BUTTON" && typeof FACTS !== "undefined" && FACTS.length) {
  slashes.addEventListener("click", () => {
    if (slashes.classList.contains("is-fact")) {
      slashes.classList.remove("is-fact");
      morph(SLASHES);
      return;
    }
    let i = Math.floor(Math.random() * FACTS.length);
    if (FACTS.length > 1 && i === lastFact) i = (i + 1) % FACTS.length;
    lastFact = i;
    slashes.classList.add("is-fact");
    morph(FACTS[i]);
  });
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="tel:"]');
  if (!link) return;
  e.preventDefault();

  const number = link.dataset.copy || link.getAttribute("href").slice(4);
  const label = link.dataset.label || link.textContent;
  link.dataset.label = label;
  const show = (text) => {
    link.textContent = text;
    clearTimeout(link._reset);
    link._reset = setTimeout(() => { link.textContent = label; }, 1600);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(number).then(() => show("copied"), () => show(number));
  } else {
    show(number);
  }
});
