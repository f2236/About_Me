"use strict";
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const tags = (stack) =>
  `<div class="tags">${stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>`;
const symbols = {
  containers: ["â–¦", "â¬¡", "â–¥"],
  hostel: ["âŒ‚", "â‡„", "âœ“"],
  agents: ["âœ³", "â—Ž", "â—‡"],
  signal: ["âˆ¿", "â‰‹", "â—ˆ"],
  data: ["â–¤", "â‡„", "â–¥"],
  testing: ["âŒ˜", "âœ“", "â†—"],
};
function flow(p) {
  const icons = symbols[p.visual] || symbols.data;
  return `<div class="flow-visual" aria-label="Illustrative workflow: ${esc(p.flow.join(" to "))}">${p.flow.map((s, i) => `${i ? '<span class="flow-arrow" aria-hidden="true">â†’</span>' : ""}<div class="flow-node"><span class="node-symbol" aria-hidden="true">${icons[i]}</span><span>${esc(s)}</span></div>`).join("")}</div>`;
}
let projects = [],
  filter = "All";
const disciplines = [
  [
    "Full stack development",
    "From interface to application.",
    "Connecting user experiences to APIs, authentication, and structured data. Explore the role-based workflows in FixMyHostel and the course registration system.",
    ["JavaScript", "React", "Node.js", "Express", "SQLite", "MySQL", "MongoDB"],
    "FIX_MY_HOSTEL",
  ],
  [
    "AI & data systems",
    "Exploring intelligent possibilities.",
    "Working with agent orchestration, simulations, audio feature extraction, and machine-learning interfaces. From multi-agent UAV experiments to Urdu deepfake detection.",
    ["Python", "Llama", "Streamlit", "PyTorch", "TF-IDF"],
    "Multi_agent_system",
  ],
  [
    "Cloud & DevOps",
    "Connecting code to infrastructure.",
    "Packaging services with Docker, orchestrating with Kubernetes, and exploring automated delivery through Jenkins, Dagger, Terraform, and GitHub Actions.",
    [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Terraform",
      "Dagger",
      "GitHub Actions",
    ],
    "docker-kubernetes-3tier-web-app",
  ],
  [
    "Quality engineering",
    "Make confidence part of the build.",
    "Organizing mobile test automation with page objects and TestNG, and bringing repeatable test execution into continuous integration workflows.",
    ["Java", "Appium", "TestNG", "Maven", "GitHub Actions"],
    "Mobile-Test-Automation-Appium",
  ],
];
function selectDiscipline(i, focus = false) {
  document.querySelectorAll("[data-discipline]").forEach((b, n) => {
    b.setAttribute("aria-selected", n === i);
    b.tabIndex = n === i ? 0 : -1;
    if (focus && n === i) b.focus();
  });
  const d = disciplines[i];
  $("#discipline-panel").setAttribute("aria-labelledby", `discipline-${i}`);
  $("#discipline-panel").innerHTML =
    `<p class="dialog-kicker">${String(i + 1).padStart(2, "0")} / ${esc(d[0].toUpperCase())}</p><h3>${esc(d[1])}</h3><p>${esc(d[2])}</p>${tags(d[3])}<a href="https://github.com/f2236/${encodeURIComponent(d[4])}" target="_blank" rel="noopener noreferrer">Explore the source â†—</a>`;
}
$(".discipline-tabs").innerHTML = disciplines
  .map(
    (d, i) =>
      `<button role="tab" id="discipline-${i}" aria-controls="discipline-panel" data-discipline="${i}">${String(i + 1).padStart(2, "0")} <strong>${d[0]}</strong><span>â†—</span></button>`,
  )
  .join("");
$(".discipline-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-discipline]");
  if (b) selectDiscipline(+b.dataset.discipline);
});
$(".discipline-tabs").addEventListener("keydown", (e) => {
  const b = e.target.closest("[data-discipline]");
  if (!b) return;
  let i = +b.dataset.discipline;
  if (
    ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(
      e.key,
    )
  ) {
    e.preventDefault();
    i =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 3
          : (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : 3)) % 4;
    selectDiscipline(i, true);
  }
});
selectDiscipline(0);
const categories = [
  "All",
  "Full stack",
  "AI & Data",
  "Cloud & DevOps",
  "Quality engineering",
  "Archive",
  "Forks",
];
$(".filters").innerHTML = categories
  .map(
    (c) =>
      `<button data-filter="${esc(c)}" aria-pressed="${c === "All"}" class="${c === "All" ? "active" : ""}">${esc(c === "Cloud & DevOps" ? "DevOps" : c === "Quality engineering" ? "Quality" : c)}</button>`,
  )
  .join("");
function renderArchive() {
  const q = $("#search").value.trim().toLowerCase();
  const list = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      [p.name, p.title, p.description, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  $("#result-count").textContent =
    `${list.length} OF ${projects.length} REPOSITORIES`;
  $("#repository-list").innerHTML = list.length
    ? list
        .map(
          (p, i) =>
            `<details class="repo-row"><summary><span class="repo-index">${String(i + 1).padStart(2, "0")}</span><span class="repo-name">${esc(p.name)}${p.fork ? " <small>â†³ fork</small>" : ""}</span><span class="repo-category">${esc(p.category)}</span><span class="repo-toggle" aria-hidden="true">+</span></summary><div class="repo-details"><p>${esc(p.description)}</p>${tags(p.stack)}<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View repository â†—</a>${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Visit project â†—</a>` : ""}</div></details>`,
        )
        .join("")
    : '<p class="source-note">No matching projects. Try another search or filter.</p>';
}
$(".filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  filter = b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((x) => {
    x.classList.toggle("active", x === b);
    x.setAttribute("aria-pressed", x === b);
  });
  renderArchive();
});
$("#search").addEventListener("input", renderArchive);
const dialog = $("#project-dialog");
function openProject(name) {
  const p = projects.find((p) => p.name === name);
  if (!p) return;
  $("#dialog-content").innerHTML =
    `<p class="dialog-kicker">${esc(p.category.toUpperCase())} / PROJECT EXPLORER</p><h2 class="dialog-title">${esc(p.title)}</h2><p class="dialog-description">${esc(p.description)}</p>${flow(p)}<p class="source-note">Illustrative architecture Â· explore the repository for implementation details.</p>${tags(p.stack)}<a class="button lime" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Explore repository â†—</a>${p.demo ? ` <a class="button" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Visit project â†—</a>` : ""}`;
  dialog.showModal();
  document.body.style.overflow = "hidden";
}
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => (document.body.style.overflow = ""));
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
$("#featured").addEventListener("click", (e) => {
  const b = e.target.closest("[data-project]");
  if (b) openProject(b.dataset.project);
});
$("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("adnanabid093@gmail.com");
    $("#copy-status").textContent = "Email copied. Letâ€™s connect.";
  } catch {
    $("#copy-status").textContent = "Email: adnanabid093@gmail.com";
  }
});
$("#year").textContent = new Date().getFullYear();
async function init() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error("Project data unavailable");
    projects = await response.json();
    const selected = [
      "FIX_MY_HOSTEL",
      "docker-kubernetes-3tier-web-app",
      "Multi_agent_system",
      "Data_Science-A4",
      "REFACTORING_OF_LAGACY_SYSTEM",
      "Mobile-Test-Automation-Appium",
    ];
    $("#featured").innerHTML = selected
      .map((name, i) => {
        const p = projects.find((p) => p.name === name);
        return `<article class="project-card"><div class="project-art visual-${p.visual}"><span class="art-label">${esc(p.name.replaceAll("_", " ").toUpperCase())}</span>${flow(p)}<span class="art-number">SYSTEM STUDY / 0${i + 1}</span></div><div class="project-meta"><span>${esc(p.category.toUpperCase())}</span><span>${p.stars ? "\u2605 " + p.stars + " \u00b7 " : ""}0${i + 1} / 06</span></div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${tags(p.stack)}<div class="project-actions"><button data-project="${esc(p.name)}">Explore project â†—</button><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Repository â†—</a>${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Visit project â†—</a>` : ""}</div></article>`;
      })
      .join("");
    renderArchive();
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.08 },
      );
      document
        .querySelectorAll(".project-card,.section-heading,.about-copy")
        .forEach((el) => {
          el.classList.add("reveal");
          observer.observe(el);
        });
    }
  } catch (error) {
    $("#featured").innerHTML =
      '<p>Project collection is temporarily unavailable. <a href="https://github.com/f2236?tab=repositories">Explore all repositories on GitHub â†—</a></p>';
    $("#result-count").textContent =
      "Visit GitHub for the full project collection.";
    console.error(error);
  }
}
init();
