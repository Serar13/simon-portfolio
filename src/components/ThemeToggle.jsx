import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { useI18n } from "../i18n";

// "Desktop" = a wide screen driven by a mouse/trackpad. Phones and tablets
// (including an iPad in landscape, which is wide but touch-driven) don't match.
// Keep in sync with the inline script in index.html and Navbar.css.
const DESKTOP_QUERY = "(min-width: 1025px) and (hover: hover) and (pointer: fine)";
const LIGHT_QUERY = "(prefers-color-scheme: light)";
const STORAGE_KEY = "theme";

const matches = (query) =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia(query).matches
    : false;

const systemTheme = () => (matches(LIGHT_QUERY) ? "light" : "dark");

function savedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch (e) {
    return null;
  }
}

// Phones & tablets always follow the device. On desktop, a choice made with
// the toggle wins; otherwise it follows the system too.
function resolveTheme() {
  if (matches(DESKTOP_QUERY)) return savedTheme() ?? systemTheme();
  return systemTheme();
}

export default function ThemeToggle() {
  const { t } = useI18n();
  const [theme, setTheme] = useState(resolveTheme);
  const [isDesktop, setIsDesktop] = useState(() => matches(DESKTOP_QUERY));

  // Apply the theme to the page.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#f7f6f2" : "#111113");
    }
  }, [theme]);

  // React live to the OS switching light/dark and to the window crossing the
  // desktop breakpoint.
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const queries = [DESKTOP_QUERY, LIGHT_QUERY].map((q) => window.matchMedia(q));
    const update = () => {
      setIsDesktop(matches(DESKTOP_QUERY));
      setTheme(resolveTheme());
    };
    queries.forEach((mq) => mq.addEventListener("change", update));
    return () => queries.forEach((mq) => mq.removeEventListener("change", update));
  }, []);

  // Only an explicit click is remembered — never the automatic system theme.
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* ignore storage errors */
    }
    setTheme(next);
  };

  if (!isDesktop) return null;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "light" ? t("theme.toDark") : t("theme.toLight")}
      title={theme === "light" ? t("theme.dark") : t("theme.light")}
    >
      {theme === "light" ? <FiMoon /> : <FiSun />}
    </button>
  );
}
