import React, { useState } from "react";
import { ExternalLink, Github, ChevronRight } from "lucide-react";
import { projects } from "../data/mock";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Showcasing innovative solutions built with cutting-edge technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative perspective-1000"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 transition-all duration-500 transform-gpu group-hover:scale-105 group-hover:-translate-y-4 group-hover:rotate-x-12 group-hover:shadow-2xl group-hover:shadow-blue-500/20">
                {/* Project Header */}
                <div className="p-6 border-b border-slate-700/50">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex space-x-2">
                      <button className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-500 transition-all duration-300">
                        <Github size={14} />
                      </button>
                      <button className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-500 transition-all duration-300">
                        <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">{project.duration}</p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="p-6 border-b border-slate-700/50">
                  <h4 className="text-sm font-semibold text-blue-400 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600/50 hover:border-blue-400/50 hover:text-blue-400 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-cyan-400 mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {project.highlights.slice(0, 2).map((highlight, idx) => (
                      <li key={idx} className="text-sm text-slate-400 flex items-start">
                        <ChevronRight size={12} className="text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/10 transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                }`} />

                {/* 3D Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur"></div>
              </div>

              {/* Floating Elements */}
              <div className={`absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full opacity-0 transition-all duration-300 ${
                hoveredProject === project.id ? 'opacity-100 animate-ping' : ''
              }`} />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105 group">
            View All Projects
            <ChevronRight size={20} className="inline ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;