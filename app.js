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
  containers: ["\u25a6", "\u2b21", "\u25a5"],
  hostel: ["\u2302", "\u21c4", "\u2713"],
  agents: ["\u2733", "\u25ce", "\u25c7"],
  signal: ["\u223f", "\u224b", "\u25c8"],
  data: ["\u25a4", "\u21c4", "\u25a5"],
  testing: ["\u2318", "\u2713", "\u2197"],
};
function flow(p) {
  const icons = symbols[p.visual] || symbols.data;
  return `<div class="flow-visual" aria-label="Illustrative workflow: ${esc(p.flow.join(" to "))}">${p.flow.map((s, i) => `${i ? '<span class="flow-arrow" aria-hidden="true">\u2192</span>' : ""}<div class="flow-node"><span class="node-symbol" aria-hidden="true">${icons[i]}</span><span>${esc(s)}</span></div>`).join("")}</div>`;
}
const projectLabel = (p) =>
  p.displayName ||
  {
    FIX_MY_HOSTEL: "FixMyHostel",
    "docker-kubernetes-3tier-web-app": "Three-Tier Cloud Application",
    Multi_agent_system: "Multi-Agent UAV Trajectory Optimization",
    "Data_Science-A4": "Audio Deepfake & Software Defect Dashboard",
    REFACTORING_OF_LAGACY_SYSTEM: "Legacy Hospital Database Refactor",
    "Mobile-Test-Automation-Appium": "Mobile Test Automation Framework",
  }[p.name] ||
  (p.source === "CV"
    ? p.title
    : p.name.replaceAll("_", " ").replaceAll("-", " "));
function projectLinks(p, button = false) {
  return `${p.url ? `<a class="${button ? "button lime" : ""}" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View GitHub repository &#8599;</a>` : '<span class="private-note">No public repository linked</span>'}${p.demo ? `<a class="${button ? "button" : ""}" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Visit website &#8599;</a>` : ""}`;
}
function projectExplanation(p) {
  return `<div class="project-explanation"><div><h4>What it does</h4><p>${esc(p.what || p.description)}</p></div><div><h4>How it works</h4><p>${esc(p.how || (p.category === "Archive" || p.category === "Forks" ? "This repository has limited project documentation. Explore the source for the available implementation; additional architecture and runtime details have not been verified." : p.description))}</p></div><div><h4>Technology stack</h4>${tags(p.stack)}</div>${p.outcome ? `<div><h4>Engineering focus & outcomes</h4><p>${esc(p.outcome)}</p></div>` : ""}<p class="source-note">${p.source === "CV" ? "Project details from my CV." : "Project details from public repository documentation."}${p.period ? " " + esc(p.period) + "." : ""}</p></div>`;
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
    ["Python", "Ollama", "LangChain", "FastAPI", "PyTorch", "OpenCV"],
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
    `<p class="dialog-kicker">${String(i + 1).padStart(2, "0")} / ${esc(d[0].toUpperCase())}</p><h3>${esc(d[1])}</h3><p>${esc(d[2])}</p>${tags(d[3])}<a href="https://github.com/f2236/${encodeURIComponent(d[4])}" target="_blank" rel="noopener noreferrer">Explore the source \u2197</a>`;
}
$(".discipline-tabs").innerHTML = disciplines
  .map(
    (d, i) =>
      `<button role="tab" id="discipline-${i}" aria-controls="discipline-panel" data-discipline="${i}">${String(i + 1).padStart(2, "0")} <strong>${d[0]}</strong><span>\u2197</span></button>`,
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
    `${list.length} OF ${projects.length} PROJECTS & REPOSITORIES`;
  $("#repository-list").innerHTML = list.length
    ? list
        .map(
          (p, i) =>
            `<details class="repo-row"><summary><span class="repo-index">${String(i + 1).padStart(2, "0")}</span><span class="repo-name">${esc(projectLabel(p))}${p.fork ? " <small>(fork)</small>" : ""}${p.source === "CV" ? '<small class="cv-badge">CV PROJECT</small>' : ""}</span><span class="repo-category">${esc(p.category)}</span><span class="repo-toggle" aria-hidden="true">+</span></summary><div class="repo-details">${projectExplanation(p)}<div class="project-actions"><button data-project="${esc(p.name)}">Open visual overview &#8599;</button>${projectLinks(p)}</div></div></details>`,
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
    `<p class="dialog-kicker">${esc(p.category.toUpperCase())} / PROJECT EXPLORER</p><h2 class="dialog-title">${esc(projectLabel(p))}</h2><p class="dialog-description">${esc(p.description)}</p>${flow(p)}${projectExplanation(p)}<p class="source-note">Illustrative workflow; not a live system demonstration.</p><div class="project-actions">${projectLinks(p, true)}</div>`;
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
$("#repository-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-project]");
  if (b) openProject(b.dataset.project);
});
$("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("adnanabid093@gmail.com");
    $("#copy-status").textContent = "Email copied. Let\u2019s connect.";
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
      "VisionGuard",
      "Intelligent-Book-Assistant",
      "ClientHunterAI",
      "Freelance-Finder",
      "Generative-Vision-Models",
    ];
    $("#featured").innerHTML = selected
      .map((name, i) => {
        const p = projects.find((p) => p.name === name);
        return `<article class="project-card"><div class="project-art visual-${p.visual}"><span class="art-label">${esc(projectLabel(p).toUpperCase())}</span>${flow(p)}<span class="art-number">${p.source === "CV" ? "FROM MY CV" : "PUBLIC REPOSITORY"} / ${String(i + 1).padStart(2, "0")}</span></div><div class="project-meta"><span>${esc(p.category.toUpperCase())}</span><span>${p.period || (p.stars ? "&#9733; " + p.stars + " ON GITHUB" : "PROJECT STUDY")}</span></div><h3>${esc(projectLabel(p))}</h3><p>${esc(p.description)}</p><h4 class="stack-label">TECHNOLOGY STACK</h4>${tags(p.stack)}<div class="project-actions"><button data-project="${esc(p.name)}">What it does & how it works &#8599;</button>${projectLinks(p)}</div></article>`;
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
      '<p>Project collection is temporarily unavailable. <a href="https://github.com/f2236?tab=repositories">Explore all repositories on GitHub \u2197</a></p>';
    $("#result-count").textContent =
      "Visit GitHub for the full project collection.";
    console.error(error);
  }
}
init();
