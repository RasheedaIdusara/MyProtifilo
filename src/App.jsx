import { useState } from "react";
import { MotionConfig } from "framer-motion";
import NavBar from "./layouts/NavBar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experience from "./sections/Experince";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Keep the current page usable in browsers that block storage.
    }
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;