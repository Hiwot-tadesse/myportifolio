import { GraduationCap, Award, Calendar } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "Bachelor of Science in Software Engineering",
      institution: "Addis Ababa Institute of Technology (AAiT)",
      period: "2019 - Present (6th Year)",
      description:
        "Focused on software development, algorithms, and system design. Gained practical experience in JavaScript, Python, and databases like MongoDB.",
      achievements: [
        "Hands-on experience in web and app development",
        "Learned software design, testing, and deployment practices",
      ],
    },
  ];

  const certifications = [
    {
      title: "Full Stack Web Development",
      issuer: "FreeCodeCamp",
      year: "2022",
    },
    {
      title: "Mobile App Development",
      issuer: "5 Million Ethiopian Coders",
      year: "2024",
    },
    {
      title: "Data Analysis",
      issuer: "5 Million Ethiopian Coders",
      year: "2024",
    },
    {
      title: "IT Level IV Certificate",
      issuer: "Entoto Polytechnic College",
      year: "2021",
    },
  ];

  return (
    <section
      id="education"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-muted/30 to-background"
    >
      <div className="blob w-64 h-64 bg-accent/15 right-0 top-20" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Education
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </div>

        {/* MOBILE SIDE BY SIDE */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8">

          {/* Education Card */}
          <div className="p-4 md:p-8 rounded-2xl bg-card border border-border card-shadow hover:border-primary/30 transition-all duration-300">
            <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 md:w-7 md:h-7 text-primary-foreground" />
              </div>

              <div>
                <h3 className="text-sm md:text-xl font-display font-semibold mb-1">
                  {education[0].degree}
                </h3>

                <p className="text-primary text-xs md:text-base font-medium">
                  {education[0].institution}
                </p>

                <p className="text-xs md:text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                  {education[0].period}
                </p>
              </div>
            </div>

            <p className="text-xs md:text-base text-muted-foreground mb-4 md:mb-6">
              {education[0].description}
            </p>

            <div className="space-y-2 md:space-y-3">
              <h4 className="font-semibold text-[10px] md:text-sm uppercase tracking-wider text-muted-foreground">
                Achievements
              </h4>

              {education[0].achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                  <span className="text-xs md:text-sm">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="p-4 md:p-8 rounded-2xl bg-card border border-border card-shadow hover:border-primary/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-r from-accent to-secondary flex items-center justify-center">
                <Award className="w-5 h-5 md:w-7 md:h-7 text-accent-foreground" />
              </div>

              <div>
                <h3 className="text-sm md:text-xl font-display font-semibold">
                  Certifications
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Professional development
                </p>
              </div>
            </div>

            <div className="space-y-2 md:space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-2 md:p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs md:text-base font-semibold">
                        {cert.title}
                      </h4>
                      <p className="text-[10px] md:text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>

                    <span className="text-[9px] md:text-xs font-medium px-2 md:px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {cert.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EducationSection;