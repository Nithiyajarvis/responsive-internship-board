const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const typeFilter = document.querySelector("#type-filter");
const filterForm = document.querySelector("#filter-form");
const count = document.querySelector("#result-count");
const status = document.querySelector("#status-message");
const year = document.querySelector("#year");

let internships = [];
year.textContent = new Date().getFullYear();

function showStatus(title, message) {
  status.hidden = false;
  status.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = title;
  const detail = document.createElement("span");
  detail.textContent = message;
  status.append(heading, detail);
  grid.replaceChildren();
}

function addDomainOptions(records) {
  const domains = [...new Set(records.map(item => item.domain))].sort();
  for (const domain of domains) {
    const option = document.createElement("option");
    option.value = domain;
    option.textContent = domain;
    domainFilter.append(option);
  }
}

function makeCard(item) {
  const article = document.createElement("article");
  article.className = "internship-card";
  const top = document.createElement("div");
  top.className = "card-top";
  const mark = document.createElement("span");
  mark.className = "company-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = item.company.slice(0, 1).toUpperCase();
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = item.type;
  top.append(mark, tag);

  const title = document.createElement("h3");
  title.textContent = item.role;
  const company = document.createElement("p");
  company.className = "company";
  company.textContent = item.company;
  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = item.description;

  const meta = document.createElement("div");
  meta.className = "card-meta";
  for (const value of [item.domain, item.duration, item.stipend]) {
    const span = document.createElement("span");
    span.textContent = value;
    meta.append(span);
  }
  article.append(top, title, company, description, meta);
  return article;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const type = typeFilter.value;
  const filtered = internships.filter(item => {
    const searchable = [item.role, item.company, item.domain, item.description].join(" ").toLowerCase();
    return (!query || searchable.includes(query)) &&
      (domain === "all" || item.domain === domain) &&
      (type === "all" || item.type === type);
  });

  status.hidden = true;
  grid.replaceChildren();
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"} found`;
  if (!filtered.length) {
    showStatus("No internships found", "Try a different keyword or change your filters.");
    count.textContent = "0 opportunities found";
    return;
  }
  const fragment = document.createDocumentFragment();
  filtered.forEach(item => fragment.append(makeCard(item)));
  grid.append(fragment);
}

async function loadInternships() {
  try {
    const response = await fetch("data/internships.json");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const records = await response.json();
    if (!Array.isArray(records) || records.length === 0) throw new Error("The internship data is empty or invalid.");
    internships = records;
    addDomainOptions(internships);
    grid.setAttribute("aria-busy", "false");
    render();
  } catch (error) {
    grid.setAttribute("aria-busy", "false");
    count.textContent = "Unable to load listings";
    showStatus("We couldn't load internships", "Please check your connection or try opening the project through a local web server.");
    console.error("Internship data loading error:", error);
  }
}

searchInput.addEventListener("input", render);
domainFilter.addEventListener("change", render);
typeFilter.addEventListener("change", render);
filterForm.addEventListener("reset", () => {
  // The browser resets controls after this event; render on the next frame.
  requestAnimationFrame(render);
});

loadInternships();
