import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiCopy,
  FiCheck,
  FiSend,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { contactInfo } from "../data/contact";
import { GlassSection, Reveal } from "../components/MotionPrimitives";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = () => {
    if (!contactInfo.email) return;
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "error", message: "Contact form is unavailable. Please email me directly." });
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          title: `Message from ${name}`,
          message,
        },
        {
          publicKey,
          limitRate: { id: "portfolio-contact", throttle: 10000 },
        }
      );

      setStatus({ type: "success", message: "Message sent successfully! Thank you for reaching out." });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({ type: "error", message: "Unable to send your message. Please try again or email me directly." });
    } finally {
      setIsSending(false);
    }
  };

  const socialLinks = [
    { name: "GitHub", url: contactInfo.github, icon: FiGithub },
    { name: "LinkedIn", url: contactInfo.linkedin, icon: FiLinkedin },
    { name: "WhatsApp", url: contactInfo.whatsapp, icon: FaWhatsapp,},
  ];

  return (
    <GlassSection
      id="contact"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="glass-kicker">Contact</p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Let's build something{" "}
              <span className="text-primary">meaningful.</span>
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              I'm always interested in learning, collaborating, and exploring new
              software engineering opportunities.
            </p>
          </div>
        </Reveal>

        {/* Contact Layout */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Left Quick Message Form */}
          <Reveal delay={0.05} x={-16} y={10} className="min-w-0 lg:col-span-3">
            <div className="glass-panel contact-form-panel h-full p-5 sm:p-10">
              {/* Availability Pill with Live Pulse */}
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="text-xs font-medium text-primary">
                  {contactInfo.availability}
                </span>
              </div>

              <h3 className="mb-6 text-2xl font-semibold sm:text-3xl">
                Send a quick message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs text-muted-foreground">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-foreground/10 bg-background/70 px-4 py-3 text-sm text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs text-muted-foreground">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      id="contact-email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-foreground/10 bg-background/70 px-4 py-3 text-sm text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    required
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Hi Rasheeda, I'd love to discuss an internship opportunity..."
                    className="w-full rounded-xl border border-foreground/10 bg-background/70 px-4 py-3 text-sm text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FiSend
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  {isSending ? "Sending…" : "Send Message"}
                </motion.button>
                <div role="status" aria-live="polite">
                  {status && <p className={status.type === "success" ? "text-sm text-primary" : "text-sm text-error"}>{status.message}</p>}
                </div>
              </form>
            </div>
          </Reveal>

          {/* Right Details Card */}
          <Reveal delay={0.12} x={16} y={10} className="min-w-0 lg:col-span-2">
            <div className="glass-panel contact-details-panel flex h-full flex-col justify-between p-5 sm:p-9">
              <div>
                <h3 className="mb-7 text-xl font-semibold">Contact Details</h3>

                {/* Email Detail with Animated Copy Button */}
                {contactInfo.email && (
                  <div className="mb-7 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="rounded-xl bg-primary/10 p-3 text-primary">
                        <FiMail size={21} aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <p className="mb-1 text-xs text-muted-foreground">
                          Email Address
                        </p>
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="break-all font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {contactInfo.email}
                        </a>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      title="Copy email address"
                      className="flex shrink-0 items-center gap-1.5 rounded-xl border border-foreground/10 bg-foreground/[0.04] px-3 py-2.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-center gap-1 text-success"
                          >
                            <FiCheck size={15} />
                            Copied
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-center"
                          >
                            <FiCopy size={16} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                )}

                {/* Location */}
                <div className="mb-8 flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <FiMapPin size={21} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              {socialLinks.some((link) => link.url) && (
                <div>
                  <div className="mb-5 border-t border-foreground/10" />
                  <p className="mb-4 text-sm text-muted-foreground">Find me online</p>

                  <div className="flex flex-wrap gap-3">
                    {socialLinks
                      .filter((link) => link.url)
                      .map((link) => {
                        const Icon = link.icon;
                        return (
                          <motion.a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3, scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            aria-label={`Visit my ${link.name} profile`}
                            className="flex h-12 w-12 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.04] text-secondary-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                          >
                            <Icon size={21} aria-hidden="true" />
                          </motion.a>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </GlassSection>
  );
};

export default Contact;