import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUp, FiGithub, FiHeart, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { contactInfo } from "../data/contact";
import { GlassSection, Reveal } from "./MotionPrimitives";

const footerLinks = [
  ["Home", "#home"], ["About", "#about"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["Contact", "#contact"],
];

const socialLinks = [
  { label: "GitHub", icon: FiGithub, url: contactInfo.github },
  { label: "LinkedIn", icon: FiLinkedin, url: contactInfo.linkedin },
  { label: "Email", icon: FiMail, url: contactInfo.email && `mailto:${contactInfo.email}` },
  { label: "WhatsApp", icon: FaWhatsapp, url: contactInfo.whatsapp },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();
  return (
    <GlassSection as="footer" className="portfolio-footer">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal y={18}>
          <div className="glass-panel footer-panel">
            <div className="footer-brand-row">
              <div>
                <p className="glass-kicker">Software engineering portfolio</p>
                <a href="#home" aria-label="Rasheeda Idusara, back to home" className="footer-signature">
                  Rasheeda <em>Idusara.</em>
                </a>
              </div>
              <a href="#home" className="footer-top">
                <FiArrowUp aria-hidden="true" /> Back to top
              </a>
            </div>
            <motion.div aria-hidden="true" className="footer-rule"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.85, ease: "easeOut" }} />
            <div className="footer-links-row">
              <nav aria-label="Footer navigation" className="footer-nav">
                {footerLinks.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
              </nav>
              <div className="footer-socials">
                {socialLinks.filter(link => link.url).map(({ label, url, icon: Icon }, index) => (
                  <motion.a key={label} href={url}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    target={url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"
                    aria-label={label} title={label}>
                    <Icon aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <div className="footer-credit">
          <p>© {new Date().getFullYear()} Rasheeda Idusara</p>
          <p>Built with <FiHeart aria-hidden="true" /> React &amp; Tailwind CSS</p>
        </div>
      </div>
    </GlassSection>
  );
}
