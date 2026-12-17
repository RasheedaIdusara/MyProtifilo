import darkPortrait from "../assets/cinedark.png";
import lightPortrait from "../assets/darktheme.jpeg";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowDownRight, FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import TechStack from "../components/TechStack";
import { GlassSection } from "../components/MotionPrimitives";
import { contactInfo } from "../data/contact";

const socialLinks = [
  { label: "GitHub", url: contactInfo.github, icon: FaGithub },
  { label: "LinkedIn", url: contactInfo.linkedin, icon: FaLinkedinIn },
  { label: "Email", url: contactInfo.email && `mailto:${contactInfo.email}`, icon: FiMail },
  { label: "WhatsApp", url: contactInfo.whatsapp, icon: FaWhatsapp },
];

export default function Hero({ theme }) {
  return (
    <GlassSection id="home" className="hero">
      <div className="hero-layout mx-auto max-w-7xl px-6 lg:px-10">
        <div className="hero-copy">
          <p className="hero-role">Software engineering student</p>
          <h1 className="hero-name">Rasheeda <em>Idusara.</em></h1>
          <p className="hero-intro">
            I build mobile apps and web platforms, from real-time messaging
            to mapping a customer’s delivery route.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="work-link">
              Explore projects <FiArrowDownRight aria-hidden="true" />
            </a>
            {contactInfo.resumeUrl && (
              <a href={contactInfo.resumeUrl} download="Rasheeda_Idusara_Software_Engineer_Intern_CV.pdf" className="cv-link">
                <FiDownload aria-hidden="true" /> Download CV
              </a>
            )}
          </div>
          <div className="hero-socials">
            {socialLinks.filter(link => link.url).map(({ label, url, icon: Icon }) => (
              <a key={label} href={url} aria-label={label} title={label}
                target={url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
            <span className="hero-location"><FiMapPin aria-hidden="true" />{contactInfo.location}</span>
          </div>
        </div>
        <div className="portrait-stage">
          <div className="portrait-ring" aria-hidden="true"><i /><i /></div>
          <div className="glass-panel portrait-disc">
            <img src={theme === "light" ? lightPortrait : darkPortrait} alt="Portrait of Rasheeda Idusara" fetchPriority="high" />
          </div>
          <div className="glass-panel portrait-status">
            <span aria-hidden="true" />{contactInfo.availability}
          </div>
        </div>
      </div>
      <TechStack />
    </GlassSection>
  );
}
