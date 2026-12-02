// Shared site header: clicking the name opens / closes the dropdown.
// It also closes on Esc, or when clicking anywhere outside the header.
// The header never moves: the page below it scrolls inside its own columns.
const head = document.getElementById("site-head");
const nameBtn = head.querySelector(".site-name");

function setOpen(open) {
  head.classList.toggle("is-open", open);
  nameBtn.setAttribute("aria-expanded", String(open));
}

nameBtn.addEventListener("click", () => setOpen(!head.classList.contains("is-open")));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && head.classList.contains("is-open")) {
    setOpen(false);
    nameBtn.focus();
  }
});

document.addEventListener("click", (e) => {
  if (!head.contains(e.target)) setOpen(false);
});

// ---- the "////" in the top right: now a plain link to note.txt.
//      (The old random-fact effect below only runs if it is a <button> again.) ----
const slashes = head.querySelector(".slashes");
const SLASHES = slashes.textContent;
const NOISE = "/\\|_-";
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastFact = -1;
let anim = null;

// morph the current text into `to`, left to right, scrambling on the way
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
      const at = i / len; // when this letter settles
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

// ---- phone number: a click copies it instead of starting a call ----
// Works for every tel: link (the menu's "tel" and the number on Info).
// The link briefly reads "copied" (or shows the number if copying is blocked).
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="tel:"]');
  if (!link) return;
  e.preventDefault();
  // what gets copied: the link's data-copy, or the number in its href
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
    show(number); // older browsers: at least show the number to copy by hand
  }
});
