import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

export default function NavBar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const menuButton = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const sections = [...navLinks.map(link => link.href), "#contact"].map(id => document.querySelector(id));
    const updateActiveSection = () => {
      const current = sections.findLast(section => section?.getBoundingClientRect().top <= 180);
      setActiveSection(current ? `#${current.id}` : "#home");
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  function closeMenu() { setIsOpen(false); }

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === "Escape" && isOpen) {
        closeMenu();
        menuButton.current?.focus();
      }
    }}>
      <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: scrollYProgress }} />
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Rasheeda Idusara, home">
          <span className="brand-mark" aria-hidden="true">ri.</span>
          <span>Rasheeda<span className="text-primary">.</span></span>
        </a>
        <div className="desktop-links hidden md:flex">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} aria-current={activeSection === href ? "location" : undefined}>
              {label}
              {activeSection === href && <motion.span className="nav-line" layoutId="nav-line" />}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className="theme-switch" aria-label="Light mode"
            aria-pressed={theme === "light"} onClick={onToggleTheme}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a className="contact-link" href="#contact" onClick={closeMenu}>Contact me <FiArrowUpRight aria-hidden="true" /></a>
          <button ref={menuButton} type="button" aria-controls="mobile-navigation" aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"} className="menu-toggle md:hidden"
            onClick={() => setIsOpen(open => !open)}>
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen} className="mobile-links md:hidden">
        {navLinks.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu} aria-current={activeSection === href ? "location" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
