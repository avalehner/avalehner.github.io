import { useSyncExternalStore } from "react";
import SiteFrame from "./components/SiteFrame";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import BlogPage from "./pages/BlogPage";
import PostPage from "./pages/PostPage";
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

const postPrefix = "#/blog/";

function getActiveHash() {
  const hash = window.location.hash;
  return pages.has(hash) || hash.startsWith(postPrefix) ? hash : "#/";
}

export default function App() {
  const activeHash = useSyncExternalStore(subscribe, getActiveHash);

  return (
    <SiteFrame activeHash={activeHash}>
      {pages.get(activeHash) ?? <PostPage slug={activeHash.slice(postPrefix.length)} />}
    </SiteFrame>
  );
}
