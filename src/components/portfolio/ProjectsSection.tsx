import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const githubBase = "https://github.com/Hiwot-tadesse";

  const projects = [
    {
      title: "Home Project",
      description:
        "A web application for managing and exploring real estate listings, with search and filtering functionality.",
      tags: ["React", "Next.js", "MongoDB", "Tailwind CSS"],
      image: "🏠",
      color: "from-primary to-accent",
      codeLink: `${githubBase}/home-rental`,
      liveLink: `${githubBase}/home-rentals`,
    },
    {
      title: "Tutor Project",
      description:
        "An online tutoring platform that allows students to find tutors and schedule sessions with integrated messaging.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      image: "📚",
      color: "from-accent to-secondary",
      codeLink: `${githubBase}/Tutore-hub`,
      liveLink: `${githubBase}/Tutore-hub`,
    },
    {
      title: "FuelHub",
      description:
        "An application that recommends nearby fuel and charging stations for vehicles, including prices and availability.",
      tags: ["JavaScript", "Node.js", "MongoDB", "Express"],
      image: "⛽",
      color: "from-primary via-accent to-secondary",
      codeLink: `${githubBase}/FillUp`,
      liveLink: `${githubBase}/FillUp`,
    },
    {
      title: "Pocket Money Project",
      description:
        "A personal finance app for tracking expenses, budgets, and savings goals.",
      tags: ["React Native", "Firebase", "Redux"],
      image: "💰",
      color: "from-accent to-primary",
      codeLink: `${githubBase}/pocket-money`,
      liveLink: `${githubBase}/pocket-money`,
    },
    {
      title: "Ethimed Project",
      description:
        "A healthcare platform connecting hospitals and clinics with health professionals.",
      tags: ["React", "Tailwind CSS", "API Integration"],
      image: "💊",
      color: "from-secondary to-primary",
      codeLink: `${githubBase}/ethimed-project`,
      liveLink: `${githubBase}/ethimed-project`,
    },
    {
      title: "Event Finder",
      description:
        "A platform for discovering and managing local events and activities.",
      tags: ["React", "Tailwind CSS", "API Integration"],
      image: "📅",
      color: "from-secondary to-primary",
      codeLink: `${githubBase}/event-finder-website`,
      liveLink: `${githubBase}/event-finder-website`,
    },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="blob w-72 h-72 bg-primary/20 -left-20 bottom-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            My Work
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that demonstrate my skills and passion for
            building impactful solutions
          </p>
        </div>

        {/* MOBILE SIDE-BY-SIDE GRID */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group p-4 md:p-6 rounded-2xl bg-card border border-border card-shadow transition-all duration-500 hover:border-primary/50 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-2xl md:text-3xl mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {project.image}
              </div>

              <h3 className="text-sm md:text-xl font-display font-semibold mb-2 md:mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 md:gap-2 mb-4 md:mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 md:px-3 py-1 text-[10px] md:text-xs font-medium rounded-full bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-3 md:pt-4 border-t border-border">
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 md:gap-2 text-xs md:text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-3 h-3 md:w-4 md:h-4" />
                  Code
                </a>

                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 md:gap-2 text-xs md:text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
                  Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;