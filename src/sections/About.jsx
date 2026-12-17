import { FiArrowUpRight } from "react-icons/fi";
import { FaLaptopCode, FaServer, FaMobileAlt } from "react-icons/fa";
import { GlassSection, Reveal } from "../components/MotionPrimitives";

const capabilities = [
  {
    title: "Backend Development",
    description:
      "Developing backend functionality, REST APIs and database-driven applications using Java.",
    icon: FaServer,
  },
  {
    title: "Mobile Development",
    description:
      "Creating Android applications with Java and integrating services such as Firebase.",
    icon: FaMobileAlt,
  },
  {
    title: "Frontend Development",
    description:
      "Building responsive and interactive user interfaces with React, JavaScript and Tailwind CSS.",
    icon: FaLaptopCode,
  },
];

const About = () => {
  return (
    <GlassSection
      id="about"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="glass-kicker">About Me</p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                More than
                <br />
                just <span className="text-primary">code.</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed text-secondary-foreground">
                I'm a Software Engineering student with a passion for building
                reliable, scalable, and user-friendly applications. I enjoy
                solving complex problems, exploring new technologies, and
                continuously improving my software development skills.
              </p>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary"
              >
                Explore My Projects
                <FiArrowUpRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Capability Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.12}>
                <div className="glass-panel capability-card h-full p-7">
                  <div className="capability-icon" aria-hidden="true">
                    <Icon size={25} aria-hidden="true" />
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </GlassSection>
  );
};

export default About;