import React, { useEffect, useState } from "react";
import { ChevronDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personalInfo } from "../data/mock";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* 3D Interactive Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.1) 0%, transparent 70%)`
        }}
      />

      {/* 3D Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-3d opacity-20"
            style={{
              left: `${20 + (i * 10)}%`,
              top: `${20 + (i * 8)}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${8 + i}s`
            }}
          >
            <div className="w-16 h-16 border border-blue-400/30 transform rotate-45 animate-spin-slow"></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Profile Image */}
        <div className="mb-8 relative">
          <div className="w-48 h-48 mx-auto relative">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-blue-400/30 animate-pulse-glow">
              <img 
                src="https://customer-assets.emergentagent.com/job_info-portfolio/artifacts/9vpbg03l_WhatsApp%20Image%202025-08-23%20at%206.16.20%20AM.jpeg"
                alt="Nagarjuna Reddy Bhimavarapu"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-spin-slow"></div>
            <div className="absolute -inset-4 rounded-full border border-cyan-400/10 animate-pulse"></div>
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-slide-up">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
            {personalInfo.name}
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 animate-slide-up animation-delay-200">
          {personalInfo.title}
        </h2>

        {/* Location */}
        <div className="flex items-center justify-center text-slate-400 mb-8 animate-slide-up animation-delay-400">
          <MapPin size={20} className="mr-2" />
          <span>{personalInfo.location}</span>
        </div>

        {/* Description */}
        <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-slide-up animation-delay-600">
          {personalInfo.objective}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up animation-delay-800">
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-16 animate-slide-up animation-delay-1000">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-slate-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
          >
            <Github size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-slate-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="w-12 h-12 border border-slate-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ChevronDown size={32} className="mx-auto text-slate-400" />
        </div>
      </div>
    </section>
  );
};

export default Hero;