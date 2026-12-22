import { site } from "./data/site";
import { projects } from "./data/projects";

test("site data is present", () => {
  expect(site.name).toBeTruthy();
  expect(site.email).toMatch(/@/);
});

test("projects data is a non-empty list", () => {
  expect(Array.isArray(projects)).toBe(true);
  expect(projects.length).toBeGreaterThan(0);
});
