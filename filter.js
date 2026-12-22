(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.InternshipFilters = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  function normalise(value) { return String(value ?? "").trim().toLocaleLowerCase(); }
  function getDomains(records) {
    return [...new Set(records.map(item => item.domain).filter(Boolean))].sort((a,b) => a.localeCompare(b));
  }
  function filterInternships(records, filters = {}) {
    const query = normalise(filters.query);
    const domain = normalise(filters.domain);
    const mode = normalise(filters.mode);
    return records.filter(item => {
      const searchable = [item.title, item.domain, item.location, ...(item.skills || [])].map(normalise).join(" ");
      return (!query || searchable.includes(query)) &&
        (!domain || normalise(item.domain) === domain) &&
        (!mode || normalise(item.mode) === mode);
    });
  }
  return { normalise, getDomains, filterInternships };
});
