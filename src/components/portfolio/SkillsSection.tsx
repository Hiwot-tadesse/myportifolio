const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript", "TypeScript", "Java"],
    },
    {
      title: "Web Development",
      skills: ["React", "Node.js", "HTML/CSS", "Tailwind CSS", "Next.js"],
    },
    {
      title: "Backend & Database",
      skills: ["Express.js", "PostgreSQL", "MongoDB"],
    },
    {
      title: "Machine Learning & Tools",
      skills: ["TensorFlow", "Scikit-learn", "Git/GitHub", "Docker", "Figma"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-muted/30"
    >
      <div className="blob w-80 h-80 bg-secondary/20 right-0 top-1/4" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Skills & Expertise
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Technical <span className="gradient-text">Proficiencies</span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills across various domains of software development
          </p>
        </div>

        {/* MOBILE SIDE BY SIDE */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-4 md:p-6 rounded-2xl bg-card border border-border card-shadow hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-sm md:text-lg font-display font-semibold mb-4 md:mb-5 gradient-text">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-1 md:gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 md:px-4 py-1 md:py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-[10px] md:text-sm font-medium border border-primary/20 hover:border-primary/40 hover:scale-105 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;