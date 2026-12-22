const test = require("node:test");
const assert = require("node:assert/strict");
const { filterInternships, getDomains, normalise } = require("./filter.js");
const { internships } = require("./data/internships.json");

test("normalise trims and ignores letter case", () => {
  assert.equal(normalise("  PyThOn  "), "python");
});
test("data contains 24 records and keeps the five official seed IDs", () => {
  assert.equal(internships.length, 24);
  for (const id of ["INT-101","INT-102","INT-103","INT-104","INT-105"]) {
    assert.ok(internships.some(item => item.id === id), `missing ${id}`);
  }
});
test("all record IDs are unique", () => {
  assert.equal(new Set(internships.map(item => item.id)).size, internships.length);
});
test("getDomains returns sorted unique domains", () => {
  const domains = getDomains(internships);
  assert.equal(domains.length, 8);
  assert.deepEqual(domains, [...domains].sort((a,b) => a.localeCompare(b)));
});
test("search finds a role title without case sensitivity", () => {
  const result = filterInternships(internships, { query: "frontend" });
  assert.ok(result.some(item => item.id === "INT-101"));
  assert.ok(result.every(item => item.title.toLowerCase().includes("frontend")));
});
test("search includes skills, not only titles", () => {
  const result = filterInternships(internships, { query: "Figma" });
  assert.ok(result.some(item => item.id === "INT-103"));
});
test("domain and mode filters combine", () => {
  const result = filterInternships(internships, { domain: "Full Stack Development", mode: "Remote" });
  assert.ok(result.length > 0);
  assert.ok(result.every(item => item.domain === "Full Stack Development" && item.mode === "Remote"));
});
test("empty filters return every record", () => {
  assert.equal(filterInternships(internships).length, 24);
});
test("unmatched search returns an empty array", () => {
  assert.deepEqual(filterInternships(internships, { query: "no-such-role-xyz" }), []);
});
