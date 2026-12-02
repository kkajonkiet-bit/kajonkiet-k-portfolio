// Large view, shared by the works galleries and the inventory board.
//   openViewer(items, index)
//   items: [{ src, video (true for a clip), alt, caption }]
// Shows items[index] big on a white screen, with its caption underneath.
// Close: click anywhere, the Close button or Esc. With several items,
// the left / right arrow keys step through them.
const viewer = document.createElement("div");
viewer.className = "viewer";
viewer.hidden = true;
viewer.setAttribute("role", "dialog");
viewer.setAttribute("aria-modal", "true");
viewer.setAttribute("aria-label", "Enlarged image");
viewer.innerHTML =
  '<button class="viewer-close" type="button">Close</button>' +
  '<button class="viewer-nav viewer-prev" type="button" aria-label="Previous">\u2190</button>' +
  '<button class="viewer-nav viewer-next" type="button" aria-label="Next">\u2192</button>' +
  '<figure class="viewer-body"></figure>';
document.body.append(viewer);

const viewerBody = viewer.querySelector(".viewer-body");
const viewerClose = viewer.querySelector(".viewer-close");
let viewerItems = [];
let viewerIndex = 0;
let viewerOpener = null;

function stepViewer(step) {
  if (viewerItems.length < 2) return;
  viewerIndex = (viewerIndex + step + viewerItems.length) % viewerItems.length;
  showViewerItem();
}
viewer.querySelector(".viewer-prev").addEventListener("click", (e) => { e.stopPropagation(); stepViewer(-1); });
viewer.querySelector(".viewer-next").addEventListener("click", (e) => { e.stopPropagation(); stepViewer(1); });
// phones: swipe left / right to step
let swipeX = null;
viewer.addEventListener("touchstart", (e) => { swipeX = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", (e) => {
  if (swipeX == null) return;
  const dx = e.changedTouches[0].clientX - swipeX;
  swipeX = null;
  if (Math.abs(dx) > 50) { viewer.dataset.swiped = "1"; stepViewer(dx < 0 ? 1 : -1); }
});

function showViewerItem() {
  const item = viewerItems[viewerIndex];
  let media;
  if (item.video) {
    media = document.createElement("video");
    media.src = item.src;
    media.muted = media.loop = media.autoplay = media.playsInline = true;
    media.controls = true; // lets people turn the sound on
    media.addEventListener("click", (e) => e.stopPropagation());
    if (item.alt) media.setAttribute("aria-label", item.alt);
  } else {
    media = document.createElement("img");
    media.src = item.src;
    media.alt = item.alt || "";
  }
  viewerBody.replaceChildren(media);
  if (item.caption) {
    const c = document.createElement("figcaption");
    c.textContent = item.caption;
    viewerBody.append(c);
  }
}

function openViewer(items, index = 0) {
  if (!items.length) return;
  viewerItems = items;
  viewerIndex = index;
  viewerOpener = document.activeElement;
  viewer.classList.toggle("is-multi", items.length > 1);
  showViewerItem();
  viewer.hidden = false;
  viewerClose.focus({ preventScroll: true });
}

function closeViewer() {
  if (viewer.hidden) return;
  viewer.hidden = true;
  viewerBody.replaceChildren(); // stops a playing video
  viewerOpener?.focus?.({ preventScroll: true });
}

viewer.addEventListener("click", () => {
  if (viewer.dataset.swiped) { delete viewer.dataset.swiped; return; } // a swipe isn't a close
  closeViewer();
});
document.addEventListener("keydown", (e) => {
  if (viewer.hidden) return;
  if (e.key === "Escape") closeViewer();
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step && viewerItems.length > 1) {
    e.preventDefault();
    stepViewer(step);
  }
});
