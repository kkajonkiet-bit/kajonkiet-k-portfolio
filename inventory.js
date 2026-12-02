// Inventory page: a board of loose items (from inventory-data.js) that
// visitors can drag around. Positions are kept in % of the board, so the
// arrangement scales with the window. Nothing is saved: a reload restores
// the starting layout. On phones the items simply stack (no dragging).
const board = document.getElementById("inv-board");
const noteList = document.getElementById("inv-notes");
const phone = window.matchMedia("(max-width: 900px)");
let topZ = 1;

noteList.replaceChildren(...INVENTORY.notes.map((n) => {
  const li = document.createElement("li");
  li.textContent = n;
  return li;
}));

function build(item) {
  const el = document.createElement("figure");
  el.className = `inv-item inv-${item.type}`;
  el.tabIndex = 0;
  el.style.width = `${item.w}%`;
  el.dataset.x = item.x;
  el.dataset.y = item.y;

  if (item.type === "quote") {
    const q = document.createElement("blockquote");
    q.textContent = `“${item.text}”`;
    el.append(q);
    if (item.source) {
      const s = document.createElement("figcaption");
      s.textContent = item.source;
      el.append(s);
    }
  } else {
    const frame = document.createElement("div");
    frame.className = item.src ? "inv-media" : "inv-media frame x";
    if (!item.src) frame.style.aspectRatio = item.ratio || "4 / 3";
    if (item.type === "video") {
      // a silent looping clip, like a moving photo
      const v = document.createElement("video");
      v.src = item.src;
      v.muted = v.loop = v.autoplay = v.playsInline = true;
      v.setAttribute("aria-label", item.alt || "");
      v.addEventListener("loadedmetadata", () => place(el));
      frame.append(v);
    } else if (item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || "";
      img.draggable = false;
      img.addEventListener("load", () => place(el));
      frame.append(img);
    }
    el.append(frame);
    if (item.caption) {
      const c = document.createElement("figcaption");
      c.textContent = item.caption;
      el.append(c);
    }
  }

  if (item.link) {
    el.dataset.link = item.link;
    el.classList.add("has-link");
    el.setAttribute("aria-label", `${item.caption || item.alt || item.text || "Item"} (opens link)`);
  }
  return el;
}

// keep an item inside the board, then position it from its stored %
function place(el) {
  if (phone.matches) return;
  const bw = board.clientWidth, bh = board.clientHeight;
  const maxX = Math.max(0, 100 - (el.offsetWidth / bw) * 100);
  const maxY = Math.max(0, 100 - (el.offsetHeight / bh) * 100);
  el.dataset.x = Math.min(Math.max(+el.dataset.x, 0), maxX);
  el.dataset.y = Math.min(Math.max(+el.dataset.y, 0), maxY);
  el.style.left = `${el.dataset.x}%`;
  el.style.top = `${el.dataset.y}%`;
}

// The board is taller than the screen and scrolls (height set in style.css,
// .inv-page.is-scroll .inv-board); items keep their % positions.
{
  const page = document.querySelector(".inv-page");
  page.classList.add("is-scroll");
  const setH = () => page.style.setProperty("--page-h", `${page.clientHeight}px`);
  setH();
  window.addEventListener("resize", setH);
}

const items = INVENTORY.items.map(build);
board.replaceChildren(...items);
const placeAll = () => items.forEach(place);
placeAll();
window.addEventListener("resize", placeAll);
phone.addEventListener("change", placeAll);

// ---- dragging (mouse, pen and touch on desktop-sized screens) ----
let drag = null;

board.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".inv-item");
  if (!el || phone.matches || e.button !== 0) return;
  e.preventDefault();
  el.setPointerCapture(e.pointerId);
  el.style.zIndex = ++topZ;
  el.classList.add("is-dragging");
  drag = { el, sx: e.clientX, sy: e.clientY, x: +el.dataset.x, y: +el.dataset.y, moved: false };
});

board.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
  drag.el.dataset.x = drag.x + (dx / board.clientWidth) * 100;
  drag.el.dataset.y = drag.y + (dy / board.clientHeight) * 100;
  place(drag.el);
});

// a click (not a drag): open the item's link, or show the picture large
function activate(el) {
  if (el.dataset.link) window.open(el.dataset.link, "_blank", "noopener");
  else openItem(el);
}

function endDrag(e) {
  if (!drag) return;
  const { el, moved } = drag;
  el.classList.remove("is-dragging");
  drag = null;
  if (!moved && e.type === "pointerup") activate(el);
}
board.addEventListener("pointerup", endDrag);
board.addEventListener("pointercancel", endDrag);

// phones: no dragging, so a tap does the same
board.addEventListener("click", (e) => {
  const el = e.target.closest(".inv-item");
  if (el && phone.matches) activate(el);
});

// keyboard: arrows move the focused item (Shift = bigger steps), Enter opens it
board.addEventListener("keydown", (e) => {
  const el = e.target.closest(".inv-item");
  if (!el) return;
  if (e.key === "Enter") {
    activate(el);
    return;
  }
  const step = e.shiftKey ? 5 : 1;
  const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
  if (!move || phone.matches) return;
  e.preventDefault();
  el.style.zIndex = ++topZ;
  el.dataset.x = +el.dataset.x + move[0];
  el.dataset.y = +el.dataset.y + move[1];
  place(el);
});

// ---- large view (viewer.js) ----
function openItem(el) {
  const media = el.querySelector(".inv-media img, .inv-media video");
  if (!media) return; // quotes and empty placeholders stay as they are
  const caption = el.querySelector("figcaption");
  openViewer([{
    src: media.currentSrc || media.src,
    video: media.tagName === "VIDEO",
    alt: media.alt || media.getAttribute("aria-label") || "",
    caption: caption ? caption.textContent : "",
  }]);
}

// ---- shuffle: a new random arrangement ----
// Desktop: every item gets a new random spot, chosen to overlap the others
// as little as possible. Phones: the stacked order is shuffled instead.
const shuffleBtn = document.getElementById("inv-shuffle");

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleBoard() {
  if (phone.matches) {
    board.replaceChildren(...shuffled(items));
    return;
  }
  const bw = board.clientWidth, bh = board.clientHeight, gap = 16;
  const placed = [];
  const overlap = (a, b) =>
    Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
    Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

  board.classList.add("is-shuffling");
  for (const el of shuffled(items)) {
    const w = el.offsetWidth + gap, h = el.offsetHeight + gap;
    let best = null;
    for (let t = 0; t < 400; t++) {
      const r = { x: Math.random() * Math.max(0, bw - w + gap), y: Math.random() * Math.max(0, bh - h + gap), w, h };
      const score = placed.reduce((s, p) => s + overlap(r, p), 0);
      if (!best || score < best.score) best = { ...r, score };
      if (score === 0) break;
    }
    placed.push(best);
    el.dataset.x = (best.x / bw) * 100;
    el.dataset.y = (best.y / bh) * 100;
    el.style.zIndex = ++topZ;
    place(el);
  }
  setTimeout(() => board.classList.remove("is-shuffling"), 800);
}

shuffleBtn.addEventListener("click", shuffleBoard);
