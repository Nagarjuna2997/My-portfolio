import React, { useEffect, useState } from "react";
import { Code, Globe, Cloud, Brain } from "lucide-react";
import { skills } from "../data/mock";

const Skills = () => {
  const [visibleSkills, setVisibleSkills] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleSkills(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={24} />,
      skills: skills.programmingLanguages,
      color: "from-blue-400 to-blue-600",
      bgColor: "from-blue-400/20 to-blue-600/20"
    },
    {
      title: "Web & Frameworks",
      icon: <Globe size={24} />,
      skills: skills.webFrameworks,
      color: "from-green-400 to-green-600",
      bgColor: "from-green-400/20 to-green-600/20"
    },
    {
      title: "Cloud & Tools",
      icon: <Cloud size={24} />,
      skills: skills.cloudTools,
      color: "from-purple-400 to-purple-600",
      bgColor: "from-purple-400/20 to-purple-600/20"
    },
    {
      title: "Machine Learning",
      icon: <Brain size={24} />,
      skills: skills.machineLearning,
      color: "from-cyan-400 to-cyan-600",
      bgColor: "from-cyan-400/20 to-cyan-600/20"
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="group bg-slate-800/30 rounded-xl p-6 border border-slate-700/50 hover:border-blue-400/50 transition-all duration-500 transform hover:scale-105"
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.bgColor} rounded-lg flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className={`relative overflow-hidden bg-slate-700/30 rounded-lg p-3 border border-slate-600/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 ${
                      visibleSkills ? 'animate-slide-up' : 'opacity-0'
                    }`}
                    style={{ 
                      animationDelay: `${(categoryIndex * 200) + (skillIndex * 50)}ms` 
                    }}
                  >
                    <div className="relative z-10">
                      <span className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300">
                        {skill}
                      </span>
                    </div>
                    
                    {/* Animated Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.bgColor} opacity-0 hover:opacity-100 transition-opacity duration-300`} />
                    
                    {/* Skill Level Animation */}
                    <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${category.color} transition-all duration-1000 ${
                      visibleSkills ? 'w-full' : 'w-0'
                    }`} style={{ transitionDelay: `${(categoryIndex * 200) + (skillIndex * 50) + 200}ms` }} />
                  </div>
                ))}
              </div>

              {/* Floating Orb */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* 3D Skill Visualization */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-slate-800/50 to-slate-700/50 border border-slate-600/50 relative group cursor-pointer">
            <div className="text-3xl font-bold text-blue-400 group-hover:scale-110 transition-transform duration-300">
              25+
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-slate-400 whitespace-nowrap">
              Technologies Mastered
            </div>
            
            {/* Orbiting Elements */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-blue-400/60 rounded-full animate-orbit opacity-70"
                style={{
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: '8s'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;