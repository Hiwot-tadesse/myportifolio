import { Code2, Brain, Palette, Users } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Full-stack development with modern frameworks",
    },
    {
      icon: Code2,
      title: "Mobile App Development",
      description: "Building cross-platform mobile applications",
    },
   
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Experienced in agile team environments",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="blob w-64 h-64 bg-accent/20 -left-32 top-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Passionate <span className="gradient-text">Software Engineer</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a 6th-year Software Engineering student at AAiT with strong skills in 
              web development, backend systems, and machine learning. I enjoy building 
              practical applications with clean UI design and solving real-world problems 
              through technology.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I have hands-on experience in academic, personal, and team-based projects, 
              always striving to create solutions that make a difference. My passion lies 
              in combining technical excellence with user-centered design.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {["Python", "React", "Node.js", "TypeScript", "Machine Learning", "UI/UX"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-foreground text-sm font-medium border border-primary/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-card border border-border card-shadow transition-all duration-300 hover:border-primary/50 hover:scale-105 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
