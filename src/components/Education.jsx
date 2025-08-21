import React from "react";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Shekhawati Institute",
      year: "Pursuing (3rd Year)",
      details: "Focusing on Web Development, Java Programming, and Data Structures & Algorithms.",
    },
    {
      degree: "Senior Secondary (12th, PCM)",
      school: "RBSE Board",
      year: "2022",
      details: "Scored 79% in Physics, Chemistry, and Mathematics.",
    },
    {
      degree: "Secondary (10th)",
      school: "RBSE Board",
      year: "2020",
      details: "Achieved 64%.",
    },
  ];

  return (
    <section id="education" className="max-w-4xl mx-auto py-20 px-6">
      {/* Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-10 flex items-center gap-2">
        <GraduationCap size={28} /> Education
      </h2>

      {/* Timeline */}
      <div className="relative border-l border-gray-700">
        {education.map((edu, index) => (
          <div key={index} className="mb-10 ml-6">
            {/* Dot */}
            <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-blue-500 rounded-full ring-4 ring-gray-900"></span>
            
            {/* Card */}
            <div className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-blue-500/30 transition">
              <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
              <p className="text-sm text-gray-400">{edu.school} • {edu.year}</p>
              <p className="mt-2 text-gray-300 text-sm">{edu.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
