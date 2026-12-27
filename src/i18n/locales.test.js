import en from "./locales/en.js";
import ro from "./locales/ro.js";
import hu from "./locales/hu.js";
import de from "./locales/de.js";
import fr from "./locales/fr.js";
import es from "./locales/es.js";
import no from "./locales/no.js";
import { LOCALE_CODES, localizePath, splitLocale, matchBrowserLocale } from "./config";
import { projects } from "../data/projects";

const others = { ro, hu, de, fr, es, no };

test("every configured language has a file", () => {
  expect(Object.keys(others).sort()).toEqual(LOCALE_CODES.filter((c) => c !== "en").sort());
});

describe.each(Object.entries(others))("%s translation", (code, dict) => {
  test("has every UI string, with the same {placeholders}", () => {
    for (const [key, text] of Object.entries(en.ui)) {
      expect(dict.ui[key], `${code}: ${key}`).toBeTruthy();
      for (const ph of text.match(/\{\w+\}/g) || []) expect(dict.ui[key]).toContain(ph);
    }
  });

  test("has every project, with matching gallery and deliverables", () => {
    for (const p of projects) {
      const a = en.projects[p.id];
      const b = dict.projects[p.id];
      expect(b, `${code}: ${p.id}`).toBeTruthy();
      expect((b.gallery || []).length).toBe((a.gallery || []).length);
      expect((b.deliverables || []).length).toBe((a.deliverables || []).length);
    }
  });

  test("has the resume and SEO texts", () => {
    expect(dict.resume.experience.length).toBe(en.resume.experience.length);
    for (const k of Object.keys(en.seo)) expect(dict.seo[k]).toBeTruthy();
  });
});

test("English captions exist for every gallery image", () => {
  for (const p of projects) {
    expect((en.projects[p.id].gallery || []).length).toBe((p.gallery || []).length);
  }
});

test("locale paths round-trip", () => {
  expect(localizePath("/", "ro")).toBe("/ro");
  expect(localizePath("/projects/x", "de")).toBe("/de/projects/x");
  expect(localizePath("/projects", "en")).toBe("/projects");
  expect(splitLocale("/ro/projects/x")).toEqual({ locale: "ro", path: "/projects/x" });
  expect(splitLocale("/robots")).toEqual({ locale: "en", path: "/robots" });
  expect(matchBrowserLocale(["nb-NO", "en"])).toBe("no");
  expect(matchBrowserLocale(["it-IT"])).toBe("en");
});
