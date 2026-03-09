import { Github, Linkedin, Mail, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated Background Blobs */}
      <div
        className="blob w-96 h-96 bg-primary/30 top-20 -left-48"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="blob w-80 h-80 bg-accent/30 top-40 right-20"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="blob w-72 h-72 bg-secondary/30 bottom-20 left-1/3"
        style={{ animationDelay: "-10s" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Profile Image (First on Mobile) */}
          <div
            className="flex-1 order-1 lg:order-2 flex justify-center animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary animate-pulse-slow opacity-20 scale-110" />
              <div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-secondary via-accent to-primary animate-pulse-slow opacity-10 scale-125"
                style={{ animationDelay: "-2s" }}
              />

              {/* Photo */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full gradient-border overflow-hidden glow">
                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-muted to-card flex items-center justify-center overflow-hidden">
                  <img
                    src={profilePhoto}
                    alt="Hiwot Tadesse"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Labels */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-card border border-border card-shadow animate-float">
                <span className="text-sm font-semibold">
                  💻 Full Stack Developer
                </span>
              </div>

              <div
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-card border border-border card-shadow animate-float"
                style={{ animationDelay: "-2s" }}
              >
                <span className="text-sm font-semibold">🎓 6th Year</span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 order-2 lg:order-1 text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for work
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
              Hi, I'm <span className="gradient-text">Hiwot</span>
              <br />
              <span className="text-foreground">Tadesse</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
              Software Engineering Student at AAiT
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-primary-foreground rounded-full bg-gradient-to-r from-primary via-accent to-secondary animate-gradient transition-all duration-300 hover:scale-105 hover:shadow-lg glow"
              >
                <Mail className="w-5 h-5" />
                Let's Connect
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-foreground rounded-full border-2 border-border bg-card transition-all duration-300 hover:border-primary hover:text-primary hover:scale-105 card-shadow"
              >
                <Download className="w-5 h-5" />
                View Work
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href="https://github.com/Hiwot-tadesse"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110 card-shadow"
              >
                <Github className="w-6 h-6" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110 card-shadow"
              >
                <Linkedin className="w-6 h-6" />
              </a>

              <a
                href="mailto:hiwottadesse9402@gmail.com"
                className="p-3 rounded-full bg-card border border-border transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110 card-shadow"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;