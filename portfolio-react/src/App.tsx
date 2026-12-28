import { useSyncExternalStore } from "react";
import SiteFrame from "./components/SiteFrame";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import "./App.css";

const pages = new Map([
  ["#/", <HomePage />],
  ["#/projects", <ProjectsPage />],
  ["#/blog", <BlogPage />],
  ["#/about", <AboutPage />],
]);

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getActiveHash() {
  const hash = window.location.hash;
  return pages.has(hash) ? hash : "#/";
}

export default function App() {
  const activeHash = useSyncExternalStore(subscribe, getActiveHash);

  return (
    <SiteFrame activeHash={activeHash}>
      {pages.get(activeHash)}
    </SiteFrame>
  );
}
