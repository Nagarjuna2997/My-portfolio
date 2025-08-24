import React from "react";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { education, certifications } from "../data/mock";

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education & <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <GraduationCap className="mr-3 text-blue-400" size={28} />
              Education
            </h3>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className="group bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
                >
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {edu.degree}
                  </h4>
                  <p className="text-lg text-blue-400 font-semibold mb-3">
                    {edu.institution}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      <span>{edu.duration}</span>
                    </div>
                  </div>

                  {edu.coursework && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-cyan-400 mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600/50 hover:border-blue-400/50 hover:text-blue-400 transition-all duration-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* 3D Hover Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <Award className="mr-3 text-cyan-400" size={28} />
              Certifications
            </h3>
            
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <div
                  key={cert.id}
                  className="group bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden"
                >
                  {/* Badge Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <Award size={20} />
                  </div>

                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 pr-16">
                    {cert.name}
                  </h4>
                  <p className="text-lg text-cyan-400 font-semibold mb-3">
                    {cert.issuer}
                  </p>
                  
                  <div className="space-y-2 text-sm text-slate-400">
                    <div className="flex items-center">
                      <span className="font-medium mr-2">Credential ID:</span>
                      <span className="font-mono text-xs bg-slate-700/50 px-2 py-1 rounded">
                        {cert.credentialId}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        <span>Issued: {cert.issued}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        <span>Expires: {cert.expires}</span>
                      </div>
                    </div>
                  </div>

                  {/* Certification Status */}
                  <div className="mt-4 inline-flex items-center px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    Active
                  </div>

                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}

              {/* Add More Certifications Placeholder */}
              <div className="group bg-slate-800/30 rounded-xl p-6 border-2 border-dashed border-slate-600/50 hover:border-cyan-400/50 transition-all duration-300 text-center">
                <div className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300">
                  <Award size={32} className="mx-auto mb-3" />
                  <p className="font-semibold">More certifications in progress...</p>
                  <p className="text-sm mt-2">Continuously learning and growing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;