import React from "react";
import { Code, Brain, Cloud, Smartphone } from "lucide-react";
import { personalInfo } from "../data/mock";

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Full-Stack Development",
      description: "Proficient in React.js, JavaScript, Java, Spring Boot, and modern web technologies"
    },
    {
      icon: <Brain size={24} />,
      title: "Machine Learning",
      description: "Experience with ML algorithms, transformers, NLP, and computer vision projects"
    },
    {
      icon: <Cloud size={24} />,
      title: "Cloud Technologies",
      description: "AWS certified with hands-on experience in EC2, S3, Lambda, and CloudFormation"
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobile Development",
      description: "Flutter and Dart expertise for cross-platform mobile application development"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm a passionate frontend developer and machine learning enthusiast currently pursuing my 
                Master's in Computer Science at Texas Tech University. With hands-on experience from 
                internships at industry leaders like AWS, Cisco, and Wipro, I bring a unique blend of 
                practical knowledge and academic rigor to every project.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My journey spans from building responsive web applications with React.js to developing 
                sophisticated machine learning models for real-world problems. I'm particularly interested 
                in the intersection of AI and web technologies, constantly exploring how emerging technologies 
                can create better user experiences.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 transform hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-400 mb-2">3+</div>
                <div className="text-slate-400">Internships</div>
              </div>
              <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 transform hover:scale-105 transition-all duration-300">
                <div className="text-3xl font-bold text-cyan-400 mb-2">10+</div>
                <div className="text-slate-400">Technologies</div>
              </div>
            </div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="group p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 perspective-1000"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-lg flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {highlight.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;