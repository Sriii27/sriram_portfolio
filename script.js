// Sample records for the interactive Data Formats Lab preview
const FORMAT_SAMPLES = {
  table: {
    isTable: true,
    rows: [
      { emp_id: 1, name: "Employee_01", department: "Data Science", salary: "$118,400", skills: "Python, SQL" },
      { emp_id: 2, name: "Employee_02", department: "Engineering", salary: "NaN (missing)", skills: "Docker, AWS" },
      { emp_id: 3, name: "Employee_03", department: "Analytics", salary: "$94,250", skills: "Pandas, Tableau" }
    ],
    caption: "Parsed Pandas DataFrame view after normalizing nested skills and coercing numeric columns."
  },
  csv: {
    code: `emp_id,name,department,salary,skills
1,Employee_01,Data Science,118400,Python;SQL
2,Employee_02,Engineering,,Docker;AWS
3,Employee_03,Analytics,94250,Pandas;Tableau`,
    caption: "Compact flat table format. Multi-value fields like skills must be delimited (e.g., ';') and empty strings map to NaN in Pandas."
  },
  json: {
    code: `[
  {
    "emp_id": 1,
    "name": "Employee_01",
    "department": "Data Science",
    "salary": 118400,
    "skills": ["Python", "SQL"]
  },
  {
    "emp_id": 2,
    "name": "Employee_02",
    "department": "Engineering",
    "salary": null,
    "skills": ["Docker", "AWS"]
  },
  {
    "emp_id": 3,
    "name": "Employee_03",
    "department": "Analytics",
    "salary": 94250,
    "skills": ["Pandas", "Tableau"]
  }
]`,
    caption: "Preserves native data types (numbers, null, arrays) and nested structures directly."
  },
  xml: {
    code: `<employees>
  <employee id="1">
    <name>Employee_01</name>
    <department>Data Science</department>
    <salary>118400</salary>
    <skills>
      <skill>Python</skill>
      <skill>SQL</skill>
    </skills>
  </employee>
  <employee id="2">
    <name>Employee_02</name>
    <department>Engineering</department>
    <salary />
    <skills>
      <skill>Docker</skill>
      <skill>AWS</skill>
    </skills>
  </employee>
</employees>`,
    caption: "Verbose tag-based hierarchy parsed with ElementTree or pd.read_xml(). Every text node starts as a string."
  }
};

// All 23 free hosting & builder platforms tracked for the assignment
const PLATFORMS = [
  // 1) Static sites (8)
  { name: "GitHub Pages", track: "static", label: "Static Site", status: "live", url: "https://sriii27.github.io/sriram_portfolio/" },
  { name: "Cloudflare Pages", track: "static", label: "Static Site", status: "next", url: "" },
  { name: "Vercel", track: "static", label: "Static Site", status: "planned", url: "" },
  { name: "Netlify", track: "static", label: "Static Site", status: "planned", url: "" },
  { name: "Surge.sh", track: "static", label: "Static Site", status: "planned", url: "" },
  { name: "Firebase Hosting", track: "static", label: "Static Site", status: "planned", url: "" },
  { name: "Neocities", track: "static", label: "Static Site", status: "planned", url: "" },
  { name: "GitLab Pages", track: "static", label: "Static Site", status: "planned", url: "" },

  // 2) Drag-and-drop design (9)
  { name: "Google Sites", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Wix", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Carrd", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "WordPress.com", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Weebly", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Webflow", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Framer", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Canva Websites", track: "visual", label: "Drag & Drop", status: "planned", url: "" },
  { name: "Notion", track: "visual", label: "Drag & Drop", status: "planned", url: "" },

  // 3) Full-stack web apps (6)
  { name: "Render", track: "fullstack", label: "Full-Stack", status: "planned", url: "" },
  { name: "PythonAnywhere", track: "fullstack", label: "Full-Stack", status: "planned", url: "" },
  { name: "Railway", track: "fullstack", label: "Full-Stack", status: "planned", url: "" },
  { name: "Fly.io", track: "fullstack", label: "Full-Stack", status: "planned", url: "" },
  { name: "Koyeb", track: "fullstack", label: "Full-Stack", status: "planned", url: "" },
  { name: "InfinityFree", track: "fullstack", label: "Full-Stack", status: "planned", url: "" }
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderFormat(formatKey) {
  const output = document.getElementById("explorer-output");
  const caption = document.getElementById("explorer-caption");
  const sample = FORMAT_SAMPLES[formatKey];
  if (!output || !sample) return;

  if (sample.isTable) {
    const rowsHtml = sample.rows
      .map(
        (r) => `<tr>
          <td>${r.emp_id}</td>
          <td>${escapeHtml(r.name)}</td>
          <td>${escapeHtml(r.department)}</td>
          <td>${escapeHtml(r.salary)}</td>
          <td>${escapeHtml(r.skills)}</td>
        </tr>`
      )
      .join("");
    output.innerHTML = `<table class="data-table">
      <thead>
        <tr>
          <th>emp_id</th>
          <th>name</th>
          <th>department</th>
          <th>salary</th>
          <th>skills</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>`;
  } else {
    output.innerHTML = `<pre><code>${escapeHtml(sample.code)}</code></pre>`;
  }

  caption.textContent = sample.caption;
}

function renderPlatforms(trackFilter) {
  const grid = document.getElementById("platform-grid");
  const countEl = document.getElementById("deployed-count");
  if (!grid) return;

  const liveCount = PLATFORMS.filter((p) => p.status === "live").length;
  if (countEl) countEl.textContent = String(liveCount);

  const visible =
    trackFilter === "all"
      ? PLATFORMS
      : PLATFORMS.filter((p) => p.track === trackFilter);

  grid.innerHTML = visible
    .map((p) => {
      const badgeClass =
        p.status === "live"
          ? "badge-live"
          : p.status === "next"
            ? "badge-next"
            : "badge-planned";
      const badgeText = p.status === "live" ? "Live" : p.status === "next" ? "Up Next" : "Planned";
      const linkHtml = p.url
        ? `<a class="platform-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Open site ↗</a>`
        : "";
      return `<article class="platform-card ${p.status === "live" ? "live" : ""}">
        <div class="platform-head">
          <span class="platform-name">${escapeHtml(p.name)}</span>
          <span class="platform-badge ${badgeClass}">${badgeText}</span>
        </div>
        <span class="platform-track">${escapeHtml(p.label)}</span>
        ${linkHtml}
      </article>`;
    })
    .join("");
}

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("primary-nav");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Format explorer tabs
document.querySelectorAll(".format-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".format-tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    renderFormat(tab.dataset.format);
  });
});

// Platform track filters
document.querySelectorAll(".platform-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".platform-filter").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    renderPlatforms(btn.dataset.track);
  });
});

renderFormat("table");
renderPlatforms("all");
