import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./features/home/Home";
import { I18nProvider } from "./i18n";
import { LOCALE_CODES, localizePath } from "./i18n/config";

// Secondary pages load on demand, so the first visit only downloads Home.
// Contact is the only page that pulls in Firebase + EmailJS.
const Projects = lazy(() => import("./features/projects/Projects"));
const ProjectDetail = lazy(() => import("./features/projects/ProjectDetail"));
const Resume = lazy(() => import("./features/resume/Resume"));
const Contact = lazy(() => import("./features/contact/Contact"));
const NotFound = lazy(() => import("./features/notfound/NotFound"));

function PageFallback() {
  return <div className="page-fallback" aria-busy="true" />;
}

// Every language gets the same pages: English on the plain URLs, the others
// under their prefix. Explicit routes (no "/:lang?") so an unknown path like
// /foo still reaches the real 404 instead of being read as a language.
const pages = [
  { path: "/", element: <Home /> },
  { path: "/projects", element: <Projects /> },
  { path: "/projects/:id", element: <ProjectDetail /> },
  { path: "/resume", element: <Resume /> },
  { path: "/contact", element: <Contact /> },
];

function App() {
  return (
    <Router>
      <I18nProvider>
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              {LOCALE_CODES.flatMap((code) =>
                pages.map((page) => (
                  <Route
                    key={`${code}${page.path}`}
                    path={localizePath(page.path, code)}
                    element={page.element}
                  />
                ))
              )}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </I18nProvider>
    </Router>
  );
}

export default App;
