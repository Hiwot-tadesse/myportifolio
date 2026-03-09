import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;

    window.location.href = `mailto:hiwottadesse9402@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hiwottadesse9402@gmail.com",
      href: "mailto:hiwottadesse9402@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+251 955 405 934",
      href: "tel:+251955405934",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Addis Ababa, Ethiopia",
      href: "#",
    },
    {
      icon: Send,
      label: "Telegram",
      value: "@Hiwzoe",
      href: "https://t.me/Hiwzoe",
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Let's Connect
          </h2>
        </div>

        {/* MOBILE SIDE BY SIDE */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 md:gap-12 max-w-5xl mx-auto">

          {/* Contact Info */}
          <div className="space-y-4 md:space-y-6">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
              >
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-primary flex items-center justify-center">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>

                <div>
                  <p className="text-[11px] md:text-sm text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs md:text-base font-medium">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Social */}
            <div className="flex gap-3 md:gap-4 pt-2 md:pt-4">
              <a
                href="https://github.com/Hiwot-tadesse"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 md:p-4 rounded-xl bg-card border border-border hover:border-primary"
              >
                <Github className="w-4 h-4 md:w-6 md:h-6" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 md:p-4 rounded-xl bg-card border border-border hover:border-primary"
              >
                <Linkedin className="w-4 h-4 md:w-6 md:h-6" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 md:p-8 rounded-2xl bg-card border border-border"
          >
            <div className="space-y-4 md:space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl border"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl border"
                required
              />

              <textarea
                rows={4}
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl border"
                required
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-4 md:px-6 py-3 md:py-4 bg-primary text-white rounded-xl"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" />
                Send Message
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;