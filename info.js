// Info page: one continuous page (content in info-data.js).
//   left column    "Info"
//   middle column  section names (About, Education, Skills … Experience)
//   right column   a small column for years / sub-labels, content beside it
// info.html#experience jumps straight to Experience.
const tabs = document.getElementById("info-tabs");
const rowsEl = document.getElementById("info-rows");
const note = document.getElementById("info-note");
const contactTpl = document.getElementById("contact-template");

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

// Experience text can use two small marks:
//   *words*          → italic
//   [title](slug)    → link to a project on the works page (works.html#slug);
//                      a full address (https://…) links there instead
function rich(text) {
  const frag = document.createDocumentFragment();
  const re = /\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    frag.append(text.slice(last, m.index));
    if (m[1]) frag.append(el("em", null, m[1]));
    else {
      const a = el("a", "info-link", m[2]);
      a.href = /^(https?:|mailto:)/.test(m[3]) ? m[3] : `works.html#${m[3]}`;
      if (a.href.startsWith("http") && !a.href.includes(location.host)) { a.target = "_blank"; a.rel = "noopener"; }
      frag.append(a);
    }
    last = re.lastIndex;
  }
  frag.append(text.slice(last));
  return frag;
}

function block(cls, lines) {
  const p = el("p", cls);
  lines.forEach((line, i) => {
    if (i) p.append(document.createElement("br"));
    p.append(rich(line));
  });
  return p;
}

// one block = middle-column label (may be empty) + right column
// (small label column + content). `full` lets the content use the whole width.
function blockRow(mid, sub, content, { full = false, section = false, id } = {}) {
  const wrap = el("section", "info-row");
  if (section) wrap.classList.add("is-section");
  wrap.append(el("h2", "info-label", mid || ""));
  const body = el("div", full ? "info-body is-full" : "info-body");
  if (id) body.id = id;
  if (!full) body.append(el("p", "info-sub", sub || ""));
  content.classList.add("info-content");
  body.append(content);
  wrap.append(body);
  return wrap;
}

function entryEl(entry) {
  const item = el("div", "info-entry");
  if (entry.heading) item.append(el("p", "info-heading", entry.heading));
  if (entry.venue) item.append(el("p", "info-venue", entry.venue)); // grey, right under the heading
  if (entry.lines?.length) item.append(block("info-lines", entry.lines));
  if (entry.text?.length) item.append(block("info-desc", entry.text));
  return item;
}

function render() {
  const out = [];
  Object.entries(INFO).forEach(([key, part]) => {
    part.rows.forEach((row, r) => {
      if (row.intro) {
        const box = el("div");
        if (row.intro.heading) box.append(el("p", "info-heading", row.intro.heading));
        box.append(el("p", "info-intro", row.intro.text));
        if (row.intro.invite) box.append(el("p", "info-invite", row.intro.invite));
        box.append(contactTpl.content.cloneNode(true));
        out.push(blockRow(row.label, "", box, { full: true, section: true, id: r ? null : key }));
      } else if (key === "experience") {
        // middle column says "Experience" once; the years go in the small column
        const list = el("div");
        row.entries.forEach((e) => list.append(entryEl(e)));
        out.push(blockRow(r ? "" : part.title, row.label, list, { section: !r, id: r ? null : key }));
      } else {
        row.entries.forEach((e, i) => {
          out.push(blockRow(i ? "" : row.label, e.label, entryEl(e), { section: !i, full: !!row.full, id: r || i ? null : key }));
        });
      }
    });
  });
  rowsEl.replaceChildren(...out);

  tabs.replaceChildren(el("span", "info-title", "Info"));
  note.textContent = Object.values(INFO).map((p) => p.note).filter(Boolean).join(" / ");
  note.hidden = !note.textContent;
  document.title = "Info — Kajonkiet Khamsuk";
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView({ block: "start" });
}

render();
