import React from "react";
import { Mail, MapPin, Github, Linkedin, Download, Rocket, Star, Code2 } from "lucide-react";
import { personalInfo } from "../data/mock";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: personalInfo.location,
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: <Github size={20} />,
      label: "GitHub",
      href: personalInfo.github,
      color: "hover:text-gray-400",
      description: "Check out my code"
    },
    {
      icon: <Linkedin size={20} />,
      label: "LinkedIn",
      href: personalInfo.linkedin,
      color: "hover:text-blue-400",
      description: "Let's connect professionally"
    },
    {
      icon: <Mail size={20} />,
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      color: "hover:text-red-400",
      description: "Drop me a message"
    }
  ];

  const achievements = [
    {
      icon: <Star size={24} />,
      title: "AWS Certified",
      description: "Solutions Architect Associate",
      color: "from-orange-400 to-orange-600"
    },
    {
      icon: <Code2 size={24} />,
      title: "Full-Stack Experience",
      description: "3+ Industry Internships",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <Rocket size={24} />,
      title: "Academic Excellence",
      description: "MS in Computer Science",
      color: "from-green-400 to-green-600"
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Ready to collaborate on exciting projects or discuss opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Connect & Contact */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Ready to Work Together?</h3>
              <p className="text-lg text-slate-300 leading-relaxed mb-8">
                I'm actively seeking full-time opportunities and exciting projects where I can contribute 
                my skills in frontend development, machine learning, and cloud technologies. Let's build something amazing together!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="group flex items-center p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-lg flex items-center justify-center text-blue-400 mr-4 group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-white font-semibold hover:text-blue-400 transition-colors duration-300"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-semibold">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Download Resume Button */}
            <div className="pt-4">
              <button 
                onClick={() => window.open('https://drive.google.com/uc?export=download&id=1RcUdi_OuaSfwyWQT5R_vnAwvfrz4ZH-7', '_blank')}
                className="group w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center"
              >
                <Download size={20} className="mr-2 group-hover:animate-bounce" />
                Download Resume
              </button>
            </div>
          </div>

          {/* Right Column - Social Links & Achievements */}
          <div className="space-y-8">
            {/* Social Media Links */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
              <div className="grid gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-lg flex items-center justify-center text-blue-400 mr-4 group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                    <div>
                      <p className="text-white font-semibold group-hover:text-blue-400 transition-colors duration-300">
                        {social.label}
                      </p>
                      <p className="text-slate-400 text-sm">{social.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Key Achievements */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Why Work With Me?</h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="group bg-slate-800/50 rounded-lg p-4 border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <div className={`w-12 h-12 bg-gradient-to-br ${achievement.color} bg-opacity-20 rounded-lg flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        {achievement.icon}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold group-hover:text-blue-400 transition-colors duration-300">
                          {achievement.title}
                        </h4>
                        <p className="text-slate-400 text-sm">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center p-6 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl border border-blue-400/20">
              <div className="text-4xl mb-4">🚀</div>
              <h4 className="text-xl font-bold text-white mb-2">Ready to Start a Project?</h4>
              <p className="text-slate-400 mb-4">Let's turn your ideas into reality</p>
              <div className="flex items-center justify-center space-x-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Available Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;