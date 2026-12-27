// import { useSyncExternalStore } from "react";
// import NavBar from "./components/NavBar";
import SiteFrame from "./components/SiteFrame";
import HomePage from "./pages/HomePage";
// import ProjectsPage from "./pages/ProjectsPage";
// import BlogPage from "./pages/BlogPage";
// import AboutPage from "./pages/AboutPage";
import "./App.css";

// function subscribe(onChange: () => void) {
//   window.addEventListener("hashchange", onChange);
//   return () => window.removeEventListener("hashchange", onChange);
// }

// const pages = new Map([
//   ["#/", <HomePage />],
//   ["#/projects", <ProjectsPage />],
//   ["#/blog", <BlogPage />],
//   ["#/about", <AboutPage />],
// ]);

function App() {
  // const hash = useSyncExternalStore(subscribe, () => window.location.hash);

  return (
    <>
      <SiteFrame>
        <HomePage />
      </SiteFrame>
    </>
    // <>
    //   <NavBar />
    //   <main>{pages.get(hash) ?? <HomePage />}</main>
    // </>
  );
}

export default App;
