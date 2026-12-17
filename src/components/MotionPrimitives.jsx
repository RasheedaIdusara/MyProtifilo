import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./glass.css";

export function Reveal({ children, delay = 0, x = 0, y = 28, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GlassSection({ as: Element = "section", id, className = "", children }) {
  const section = useRef(null);
  const light = useRef(null);

  useEffect(() => {
    const surface = section.current;
    const glow = light.current;
    const enabled = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let clientX = 0;
    let clientY = 0;

    function paint() {
      frame = 0;
      const bounds = surface.getBoundingClientRect();
      glow.style.transform = `translate3d(${clientX - bounds.left}px, ${clientY - bounds.top}px, 0)`;
      glow.style.opacity = "1";
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      glow.style.opacity = "0";
    }

    function follow(event) {
      if (event.pointerType !== "mouse" || !enabled.matches) {
        hide();
        return;
      }
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    surface.addEventListener("pointermove", follow, { passive: true });
    surface.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      surface.removeEventListener("pointermove", follow);
      surface.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <Element ref={section} id={id} className={`glass-section ${className}`}>
      <div ref={light} className="glass-cursor" aria-hidden="true" />
      {children}
    </Element>
  );
}
