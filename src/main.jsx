import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./theme.css";
import App from "./App.jsx";

const container = document.getElementById("root");

// The page may arrive prerendered (static HTML for crawlers, see
// tools/prerender.mjs), hidden via #root[data-prerendered]. React replaces
// that markup on its first commit; effects run after the commit, so this is
// the earliest moment it is safe to show the root again.
function Root() {
  useEffect(() => {
    container.removeAttribute("data-prerendered");
  }, []);
  return <App />;
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
