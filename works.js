// Works page: builds the list from WORKS (works-data.js). At first only the
// list shows; clicking a title shows that project's text and images, and
// clicking it again hides them. The selection lives in the address
// (works.html#slug) so each project can be linked to directly.
//
// The "Works" heading opens a dropdown of CATEGORIES that filters the list.
// On phones, while a project is open the list folds up to that heading;
// opening the dropdown brings the list back.
const list = document.getElementById("works-list");
const text = document.getElementById("work-text");
const images = document.getElementById("work-images");
const listCol = document.querySelector(".works-list-col");
const catToggle = document.getElementById("cat-toggle");
const catLabel = document.getElementById("cat-label");
const catMenu = document.getElementById("cat-menu");
const isPhone = () => window.matchMedia("(max-width: 900px)").matches;
let category = null; // null = all works

// ---------- the "Works" dropdown ----------

function setListOpen(open) {
  listCol.classList.toggle("list-collapsed", !open);
}

function setCatOpen(open) {
  listCol.classList.toggle("cat-open", open);
  catToggle.setAttribute("aria-expanded", String(open));
  // phones with a project open: the dropdown also unfolds / folds the list
  if (isPhone() && listCol.classList.contains("has-work")) setListOpen(open);
}

catToggle.addEventListener("click", () => setCatOpen(!listCol.classList.contains("cat-open")));

function setCategory(cat) {
  category = cat;
  catLabel.textContent = ` / ${cat || "All works"}`;
  catMenu.querySelectorAll("button").forEach((b) => {
    if ((b.dataset.cat || null) === cat) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  list.querySelectorAll("li[data-cats]").forEach((li) => {
    li.hidden = !!cat && !li.dataset.cats.split("|").includes(cat);
  });
  // hide a year heading when none of its works are shown
  list.querySelectorAll("li.works-year").forEach((h) => {
    let n = h.nextElementSibling, any = false;
    while (n && !n.classList.contains("works-year")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
    h.hidden = !any;
  });
}

catMenu.replaceChildren(...[null, ...CATEGORIES].map((cat) => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = cat || "All works";
  if (cat) b.dataset.cat = cat;
  b.addEventListener("click", () => {
    setCategory(cat);
    listCol.classList.remove("cat-open");
    catToggle.setAttribute("aria-expanded", "false");
    setListOpen(true); // show the filtered list, also on phones
  });
  li.append(b);
  return li;
}));

// ---------- the selected project ----------

const set = (sel, value) => {
  const el = text.querySelector(sel);
  el.textContent = value || "";
  el.hidden = !value;
};

// plain text with links to other works: [title](slug) becomes a link to
// works.html#slug (underlined on hover, like the links in Experience)
function appendLinked(el, str) {
  const bits = str.split(/\[([^\]]+)\]\(([^)\s]+)\)/); // text, title, slug, text, …
  for (let k = 0; k < bits.length; k += 3) {
    if (bits[k]) el.append(bits[k]);
    if (k + 2 >= bits.length) break;
    const a = document.createElement("a");
    a.className = "info-link";
    a.href = `#${bits[k + 2]}`;
    a.textContent = bits[k + 1];
    el.append(a);
  }
}

// text with footnote markers: write [^1], [^2] … in intro / concept / reflect;
// each becomes a small superscript number that points to that footnote.
// [title](slug) links to another work.
function setWithNotes(sel, value) {
  const el = text.querySelector(sel);
  el.hidden = !value;
  el.replaceChildren();
  if (!value) return;
  const parts = value.split(/\[\^(\d+)\]/);
  parts.forEach((part, i) => {
    if (i % 2 === 0) { appendLinked(el, part); return; }
    const sup = document.createElement("sup");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fn-ref";
    b.textContent = part;
    b.setAttribute("aria-label", `Footnote ${part}`);
    b.addEventListener("click", () => {
      const note = text.querySelector(`.work-notes li:nth-child(${part})`);
      if (!note) return;
      note.scrollIntoView({ behavior: "smooth", block: "nearest" });
      note.classList.remove("is-flash");
      void note.offsetWidth; // restart the highlight
      note.classList.add("is-flash");
    });
    sup.append(b);
    el.append(sup);
  });
}

function render(work) {
  set(".work-name", work.title);
  set(".work-details", work.details);
  setWithNotes(".work-intro", work.intro);
  setWithNotes(".work-concept", work.concept);
  setWithNotes(".work-reflect", work.reflect);

  const notes = text.querySelector(".work-notes");
  notes.replaceChildren(...(work.notes || []).map((n) => {
    const li = document.createElement("li");
    li.textContent = n;
    return li;
  }));
  notes.hidden = !notes.children.length;

  // process archive: slides from the making of the work (work.process)
  const process = (work.process || []).map((p) => (typeof p === "string" ? { src: p } : p));
  const slides = process.map((p, i) => ({
    src: p.src, alt: p.caption || `Process slide ${i + 1}`,
    caption: `Process ${i + 1} / ${process.length}${p.caption ? ` — ${p.caption}` : ""}`,
  }));

  // gallery: each image is "full" (whole column) or "half" (two side by side).
  // Real photos keep their own proportions; placeholders use `ratio` if given.
  // every photo opens large (viewer.js); ← / → step through the gallery
  const photos = (work.images || []).filter((img) => img.src);
  const big = photos.map((img) => ({ src: img.src, alt: img.alt, caption: img.caption }));

  images.replaceChildren(...(work.images || []).map((img) => {
    const frame = document.createElement("div");
    frame.className = `frame ${img.size === "half" ? "half" : "full"}`;
    if (img.fit) frame.classList.add("fit"); // keep the whole work on screen
    if (img.space) frame.classList.add("space-after"); // extra room underneath
    if (img.mat) frame.classList.add("mat", `mat-${img.mat}`); // backdrop: black / grey / white
    if (img.ratio) frame.style.aspectRatio = img.ratio;
    if (img.youtube) {
      // a YouTube video, with a plain link underneath in case it can't play here
      frame.classList.add("video");
      const box = document.createElement("div");
      box.className = "video-box";
      box.style.aspectRatio = img.ratio || "16 / 9";
      if (location.protocol === "file:") {
        // YouTube refuses to play inside a page opened straight from disk
        // ("Video unavailable"), so show its thumbnail as a link instead.
        const poster = document.createElement("a");
        poster.href = `https://youtu.be/${img.youtube}`;
        poster.target = "_blank";
        poster.rel = "noopener";
        const thumb = document.createElement("img");
        thumb.src = `https://i.ytimg.com/vi/${img.youtube}/hqdefault.jpg`;
        thumb.alt = img.alt || `${work.title} (video)`;
        thumb.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
        poster.append(thumb);
        box.append(poster);
      } else {
        const player = document.createElement("iframe");
        player.src = `https://www.youtube.com/embed/${img.youtube}?rel=0`;
        player.title = img.alt || `${work.title} (video)`;
        player.loading = "lazy";
        player.allow = "fullscreen; picture-in-picture; encrypted-media";
        player.referrerPolicy = "strict-origin-when-cross-origin";
        box.append(player);
      }
      const link = document.createElement("a");
      link.className = "video-link";
      link.href = `https://youtu.be/${img.youtube}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Watch on YouTube \u2197";
      frame.style.aspectRatio = "";
      frame.append(box, link);
    } else if (img.video) {
      // a video file from the site's own folder (works-data.js: video, poster)
      frame.classList.add("video");
      const v = document.createElement("video");
      v.src = img.video;
      if (img.poster) v.poster = img.poster;
      v.controls = v.playsInline = true;
      v.preload = "none"; // nothing downloads until play is pressed
      v.setAttribute("aria-label", img.alt || `${work.title} (video)`);
      v.style.cssText = "display:block;width:100%;height:auto;background:#000";
      frame.style.aspectRatio = "";
      frame.append(v);
    } else if (img.src) {
      const el = document.createElement("img");
      el.src = img.src;
      el.alt = img.alt || "";
      el.loading = "lazy";
      frame.classList.add("zoomable");
      frame.tabIndex = 0;
      frame.setAttribute("role", "button");
      frame.setAttribute("aria-label", `Enlarge${img.alt ? `: ${img.alt}` : ""}`);
      const open = () => openViewer(big, photos.indexOf(img));
      frame.addEventListener("click", open);
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
      frame.append(el);
    } else {
      frame.classList.add("x", "empty");
    }
    return frame;
  }));

  // under the gallery: the process slides as a preview slideshow
  // (one slide at a time, ← / → and a strip of small thumbnails; click = large view)
  clearInterval(window.processTimer);
  if (process.length) {
    const box = document.createElement("section");
    box.className = "process-show";
    box.setAttribute("aria-label", "Process slides");

    const head = document.createElement("p");
    head.className = "process-head";
    head.textContent = "Process";

    const stage = document.createElement("button");
    stage.type = "button";
    stage.className = "process-stage";
    const shown = document.createElement("img");
    shown.alt = "";
    stage.append(shown);

    const bar = document.createElement("div");
    bar.className = "process-bar";
    const prev = document.createElement("button");
    prev.type = "button"; prev.textContent = "←"; prev.setAttribute("aria-label", "Previous slide");
    const count = document.createElement("span");
    const next = document.createElement("button");
    next.type = "button"; next.textContent = "→"; next.setAttribute("aria-label", "Next slide");
    bar.append(prev, count, next);

    const strip = document.createElement("div");
    strip.className = "process-strip";
    let cur = 0;
    const pad = (n) => String(n).padStart(2, "0");
    const thumbs = process.map((p, i) => {
      const t = document.createElement("button");
      t.type = "button";
      t.className = "process-thumb";
      t.setAttribute("aria-label", `Process slide ${i + 1}`);
      const im = document.createElement("img");
      im.src = p.src; im.alt = ""; im.loading = "lazy";
      t.append(im);
      t.addEventListener("click", () => { go(i); restart(); });
      return t;
    });
    strip.append(...thumbs);

    function go(i) {
      cur = (i + process.length) % process.length;
      shown.src = process[cur].src;
      shown.alt = slides[cur].alt;
      count.textContent = `${pad(cur + 1)} / ${pad(process.length)}`;
      thumbs.forEach((t, k) => t.toggleAttribute("aria-current", k === cur));
      const t = thumbs[cur];
      strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
    }
    // plays on its own every 4 s; pauses while the pointer is over it or the large view is open
    function restart() {
      clearInterval(window.processTimer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      window.processTimer = setInterval(() => {
        if (!box.isConnected) return clearInterval(window.processTimer);
        if (!box.matches(":hover") && document.querySelector(".viewer[hidden]")) go(cur + 1);
      }, 4000);
    }
    prev.addEventListener("click", () => { go(cur - 1); restart(); });
    next.addEventListener("click", () => { go(cur + 1); restart(); });
    stage.addEventListener("click", () => openViewer(slides, cur));

    box.append(head, stage, bar, strip);
    images.append(box);
    go(0);
    restart();
  }
}

function show(work) {
  text.hidden = images.hidden = !work;
  listCol.classList.toggle("has-work", !!work);
  listCol.classList.remove("cat-open");
  catToggle.setAttribute("aria-expanded", "false");
  setListOpen(!work);
  if (work) {
    render(work);
    // each project starts from the top of its text and its gallery
    text.scrollTop = images.scrollTop = 0;
  }

  list.querySelectorAll("a").forEach((a) => {
    if (work && a.dataset.slug === work.slug) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
  document.title = work ? `${work.title} — Kajonkiet Khamsuk` : "Works — Kajonkiet Khamsuk";
}

// the list is grouped by year: an underlined year heading, then its works
// (in the order of works-data.js) with just their titles
let lastYear = null;
list.replaceChildren(...WORKS.flatMap((work) => {
  const out = [];
  if (work.year && work.year !== lastYear) {
    const h = document.createElement("li");
    h.className = "works-year";
    h.textContent = work.year;
    out.push(h);
    lastYear = work.year;
  }
  const li = document.createElement("li");
  li.dataset.cats = (work.categories || []).join("|");
  const a = document.createElement("a");
  a.href = `#${work.slug}`;
  a.dataset.slug = work.slug;
  a.textContent = work.title;
  // clicking the open project again closes it
  a.addEventListener("click", (e) => {
    if (a.hasAttribute("aria-current")) {
      e.preventDefault();
      history.pushState(null, "", location.pathname);
      show(null);
    }
  });
  li.append(a);
  out.push(li);
  return out;
}));

function fromHash() {
  const slug = decodeURIComponent(location.hash.slice(1));
  show(WORKS.find((w) => w.slug === slug) || null);
}

window.addEventListener("hashchange", () => {
  fromHash();
  // phones: the list has folded up, so start the project from the top
  if (!text.hidden && isPhone()) window.scrollTo({ top: 0 });
});
window.addEventListener("popstate", fromHash);
setCategory(null);
fromHash();
