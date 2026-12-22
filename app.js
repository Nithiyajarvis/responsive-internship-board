(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const list = $("#internship-list");
  const template = $("#internship-card-template");
  const statusPanel = $("#status-panel");
  const count = $("#result-count");
  const form = $("#filters-form");
  const searchInput = $("#search-input");
  const domainFilter = $("#domain-filter");
  const modeFilter = $("#mode-filter");
  const resetButton = $("#reset-button");
  const dialog = $("#internship-dialog");
  let internships = [];
  let lastFocusedElement = null;

  function setStatus(type, message, actionLabel) {
    statusPanel.hidden = false;
    statusPanel.className = `status-panel ${type}`;
    statusPanel.replaceChildren();
    const messageNode = document.createElement("p");
    messageNode.textContent = message;
    statusPanel.append(messageNode);
    if (actionLabel) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button button-secondary";
      button.textContent = actionLabel;
      button.addEventListener("click", loadInternships);
      statusPanel.append(button);
    }
    list.replaceChildren();
    list.setAttribute("aria-busy", "false");
  }

  function addSkill(parent, skill) {
    const item = document.createElement("li");
    item.textContent = skill;
    parent.append(item);
  }

  function renderCards(records) {
    list.replaceChildren();
    const fragment = document.createDocumentFragment();
    records.forEach(record => {
      const card = template.content.firstElementChild.cloneNode(true);
      $("[data-field='domain']", card).textContent = record.domain;
      $("[data-field='mode']", card).textContent = record.mode;
      $(".card-title", card).textContent = record.title;
      $(".card-location", card).textContent = `⌖ ${record.location}`;
      $(".card-description", card).textContent = record.description;
      const skills = $(".skill-list", card);
      record.skills.slice(0, 4).forEach(skill => addSkill(skills, skill));
      $(".opening-count", card).textContent = `${record.openings} opening${record.openings === 1 ? "" : "s"} · ${record.duration}`;
      const button = $(".details-button", card);
      button.setAttribute("aria-label", `View details for ${record.title}`);
      button.addEventListener("click", () => openDetails(record, button));
      fragment.append(card);
    });
    list.append(fragment);
    list.setAttribute("aria-busy", "false");
    statusPanel.hidden = true;
  }

  function updateResults() {
    const results = InternshipFilters.filterInternships(internships, {
      query: searchInput.value,
      domain: domainFilter.value,
      mode: modeFilter.value
    });
    count.textContent = `${results.length} ${results.length === 1 ? "internship" : "internships"} found`;
    if (results.length === 0) {
      setStatus("empty", "No internships match those filters. Try a different keyword or clear your filters.", "Clear filters");
      const clear = statusPanel.querySelector("button");
      if (clear) clear.addEventListener("click", () => { form.reset(); updateResults(); });
      return;
    }
    renderCards(results);
  }

  function populateDomains() {
    InternshipFilters.getDomains(internships).forEach(domain => {
      const option = document.createElement("option");
      option.value = domain;
      option.textContent = domain;
      domainFilter.append(option);
    });
  }

  function openDetails(record, trigger) {
    lastFocusedElement = trigger;
    $("#dialog-domain").textContent = record.domain;
    $("#dialog-title").textContent = record.title;
    $("#dialog-location").textContent = `⌖ ${record.location}`;
    $("#dialog-description").textContent = record.description;
    $("#dialog-mode").textContent = record.mode;
    $("#dialog-duration").textContent = record.duration;
    $("#dialog-stipend").textContent = record.stipend;
    $("#dialog-openings").textContent = String(record.openings);
    $("#dialog-eligibility").textContent = record.eligibility;
    const skillList = $("#dialog-skills");
    skillList.replaceChildren();
    record.skills.forEach(skill => addSkill(skillList, skill));
    dialog.showModal();
    $("#close-dialog").focus();
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
    if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
  }

  async function loadInternships() {
    list.setAttribute("aria-busy", "true");
    statusPanel.hidden = false;
    statusPanel.className = "status-panel";
    statusPanel.replaceChildren();
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    spinner.setAttribute("aria-hidden", "true");
    const message = document.createElement("p");
    message.textContent = "Loading internship opportunities…";
    statusPanel.append(spinner, message);
    try {
      const response = await fetch("./data/internships.json");
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.internships)) throw new Error("The internship data format is invalid.");
      internships = payload.internships;
      populateDomains();
      updateResults();
    } catch (error) {
      count.textContent = "Internships could not be loaded";
      setStatus("error", "We couldn't load the internship list. Check your connection and try again.", "Try again");
      console.error("Internship data loading failed:", error);
    }
  }

  searchInput.addEventListener("input", updateResults);
  domainFilter.addEventListener("change", updateResults);
  modeFilter.addEventListener("change", updateResults);
  form.addEventListener("reset", () => window.setTimeout(updateResults, 0));
  resetButton.addEventListener("click", () => window.setTimeout(updateResults, 0));
  $("#close-dialog").addEventListener("click", closeDialog);
  $("#done-dialog").addEventListener("click", closeDialog);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener("close", () => {
    if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
  });

  loadInternships();
})();
