// Content — edit this file to update your portfolio.
const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js",
  "PHP", "MySQL", "SQL", "Docker", "Git", "REST APIs", "UI/UX"
];

const projects = [
  {
    title: "SkillHub",
    kind: "database",
    image: "assets/projects/skillhub.jpg",
    description: "PHP 8.4 + MySQL 8 development environment with Docker Compose and phpMyAdmin.",
    repo: "https://github.com/ayoub-dehbi/skillhub"
  },
  {
    title: "AutoPark",
    kind: "web",
    image: "assets/projects/autopark.jpg",
    description: "Fleet management tool for a car rental agency: browse vehicles, update prices and track availability.",
    repo: "https://github.com/ayoub-dehbi/AutoPark"
  },
  {
    title: "FloraDesk",
    kind: "web",
    image: "assets/projects/floradesk.jpg",
    description: "Digital inventory management for a plant nursery, replacing daily paper-based stock tracking.",
    repo: "https://github.com/ayoub-dehbi/FloraDesk"
  },
  {
    title: "S-rieScope",
    kind: "web",
    image: "assets/projects/s-riescope.jpg",
    description: "Online catalogue for a media library: browse series and documentaries, filter by genre, and add new titles.",
    repo: "https://github.com/ayoub-dehbi/S-rieScope"
  },
  {
    title: "Arena 212 Database",
    kind: "database",
    image: "assets/projects/arena212.jpg",
    description: "Database for a Moroccan start-up organising monthly gaming tournaments across campuses.",
    repo: "https://github.com/ayoub-dehbi/arena212-database"
  },
  {
    title: "HelpDesk",
    kind: "web",
    image: "assets/projects/helpdesk.jpg",
    description: "Support ticket web application.",
    repo: "https://github.com/ayoub-dehbi/HelpDesk"
  },
  {
    title: "YouCode Events",
    kind: "web",
    image: "assets/projects/youcode-events.jpg",
    description: "A single place to discover workshops, conferences, hackathons and meetups at YouCode.",
    repo: "https://github.com/ayoub-dehbi/YouCode-Events"
  },
  {
    title: "npvs_decoder",
    kind: "tools",
    image: "assets/projects/npvs-decoder.jpg",
    description: "Lightweight Windows GUI for decoding NPV and other tunnel configuration files, with a portable EXE.",
    repo: "https://github.com/ayoub-dehbi/npvs_decoder"
  }
];

// Render skills
const skillsList = document.getElementById("skills-list");
skillsList.innerHTML = skills.map(s => `<span class="skill">${s}</span>`).join("");

// Render projects
const grid = document.getElementById("projects-grid");
function renderProjects(filter = "all") {
  const list = filter === "all" ? projects : projects.filter(p => p.kind === filter);
  grid.innerHTML = list.map(p => `
    <article class="project reveal">
      <img class="project-img" src="${p.image}" alt="${p.title} interface preview" loading="lazy" />
      <span class="kind">${p.kind}</span>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="links">
        <a href="${p.repo}" target="_blank" rel="noopener">Code →</a>
      </div>
    </article>`).join("");
  observeReveals();
}

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Typing effect for the tagline
const roles = ["Full-stack web developer", "Clean code enthusiast", "Building fast web apps ⚡"];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  let r = 0, i = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 70); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
    else if (i > 0) { i--; setTimeout(tick, 35); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
  })();
}

// Reveal-on-scroll
let io;
function observeReveals() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }
  if (!io) {
    io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el));
}

// Mobile nav
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

renderProjects();
