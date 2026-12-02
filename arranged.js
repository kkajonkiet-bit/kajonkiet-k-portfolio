// Inventory, "Arranged" view: the same items (inventory-data.js) in rows of
// three instead of the loose board. Each picture keeps its own shape; wider
// pictures get a wider share of the row (see weight()) and the tops of a row
// line up. A number (and caption) sits centred underneath.
// Desktop: rows of three in columns 2 + 3. Phones: a loose stack, alternating
// left and right. Click a picture to see it large (← / → step through all).
//
// The button at the bottom right (next to Shuffle) names the layout it
// switches to: "Arranged" on the board (Scattered, the default), "Scattered"
// in the rows. Phones have no switch and always show the board's stack.
// Arranged is remembered in the address as inventory.html#arranged.
// Load this before inventory.js (Shuffle is shared: here it re-deals the order).
const PER_ROW = 3;
const invPage = document.querySelector(".inv-page");
const arrGrid = document.getElementById("st-grid");
const viewBtn = document.getElementById("inv-view");

let arrOrder = INVENTORY.items.map((item, i) => ({ ...item, n: i + 1 }));
let arrBuilt = false;

// share of the row: landscape pictures get wider, portrait ones narrower.
// The power below 1 keeps the difference gentle, so heights still vary.
function weight(ratio) {
  return Math.min(2.4, Math.max(0.7, Math.pow(ratio, 0.75)));
}
function setWeight(cell, ratio) {
  if (ratio) cell.style.flex = `${weight(ratio).toFixed(2)} 1 0`;
}

function arrMedia(item, cell) {
  if (item.type === "video") {
    const v = document.createElement("video");
    v.src = item.src;
    v.muted = v.loop = v.autoplay = v.playsInline = true;
    v.setAttribute("aria-label", item.alt || "");
    v.addEventListener("loadedmetadata", () => setWeight(cell, v.videoWidth / v.videoHeight));
    return v;
  }
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.alt || "";
  const fit = () => setWeight(cell, img.naturalWidth / img.naturalHeight);
  if (img.complete && img.naturalWidth) fit(); else img.addEventListener("load", fit);
  return img;
}

function renderArranged() {
  const pictures = arrOrder.filter((it) => it.type !== "quote" && it.src);
  const big = pictures.map((it) => ({ src: it.src, video: it.type === "video", alt: it.alt, caption: it.caption }));

  const cells = arrOrder.map((item, i) => {
    const cell = document.createElement("figure");
    cell.className = `st-cell st-${item.type}`;
    if (i % 2) cell.classList.add("st-alt"); // phones: every second item sits on the right

    if (item.type === "quote") {
      const q = document.createElement("blockquote");
      q.textContent = `“${item.text}”`;
      cell.append(q);
    } else {
      const box = document.createElement("div");
      box.className = "st-media";
      if (item.src) box.append(arrMedia(item, cell));
      cell.append(box);
    }

    const label = document.createElement("figcaption");
    const num = String(item.n).padStart(2, "0");
    label.textContent = item.caption ? `${num}  ${item.caption}` : item.source ? `${num}  ${item.source}` : num;
    cell.append(label);

    if (item.link || pictures.includes(item)) {
      cell.tabIndex = 0;
      cell.setAttribute("role", "button");
      cell.setAttribute("aria-label", item.link ? `${item.alt || item.caption || "Item"} (opens link)` : `Enlarge: ${item.alt || ""}`);
      if (item.link) cell.classList.add("has-link");
      const open = () => item.link
        ? window.open(item.link, "_blank", "noopener")
        : openViewer(big, pictures.indexOf(item));
      cell.addEventListener("click", open);
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    }
    return cell;
  });

  // group into rows of three
  const rows = [];
  for (let i = 0; i < cells.length; i += PER_ROW) {
    const row = document.createElement("div");
    row.className = "st-row";
    const part = cells.slice(i, i + PER_ROW);
    row.append(...part);
    // a short last row keeps the same picture sizes (empty space on the right)
    for (let k = part.length; k < PER_ROW; k++) {
      const gap = document.createElement("div");
      gap.className = "st-cell st-spacer";
      gap.setAttribute("aria-hidden", "true");
      row.append(gap);
    }
    rows.push(row);
  }
  arrGrid.replaceChildren(...rows);
  arrBuilt = true;
}

const phoneView = window.matchMedia("(max-width: 900px)");

function setView(view) {
  const arranged = view === "arranged" && !phoneView.matches; // phones: board only
  if (arranged && !arrBuilt) renderArranged();
  invPage.classList.toggle("is-arranged", arranged);
  arrGrid.hidden = !arranged;
  document.getElementById("inv-board").hidden = arranged;
  viewBtn.textContent = arranged ? "Scattered" : "Arranged";
  viewBtn.setAttribute("aria-label", `Switch to the ${viewBtn.textContent.toLowerCase()} layout`);
  // the "drag it around" footnote only applies to the board
  document.querySelectorAll("#inv-notes li").forEach((li) => {
    if (/drag/i.test(li.textContent)) li.hidden = arranged;
  });
  invPage.scrollTop = 0;
  history.replaceState(null, "", arranged ? "#arranged" : location.pathname);
}

viewBtn.addEventListener("click", () =>
  setView(invPage.classList.contains("is-arranged") ? "scattered" : "arranged"));

// Shuffle in the Arranged view re-deals the order (the board has its own shuffle)
document.getElementById("inv-shuffle").addEventListener("click", (e) => {
  if (!invPage.classList.contains("is-arranged")) return;
  e.stopImmediatePropagation();
  for (let i = arrOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arrOrder[i], arrOrder[j]] = [arrOrder[j], arrOrder[i]];
  }
  renderArranged();
});

// a window narrowed to phone size goes back to the board
phoneView.addEventListener("change", () => { if (phoneView.matches) setView("scattered"); });

// start in the view named in the address (after inventory.js has filled the notes)
window.addEventListener("DOMContentLoaded", () => setView(location.hash === "#arranged" ? "arranged" : "scattered"));
