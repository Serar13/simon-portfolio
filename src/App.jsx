import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./features/home/Home";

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

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
