import React from "react";
import { FolderGit2, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "My first project built with React, Vite, Tailwind CSS, and Three.js. It showcases my skills, education, and contact details in a stylish dark theme.",
      tech: ["React", "Vite", "Tailwind", "Three.js"],
      link: "https://github.com/dheeraj-x-7", // Replace later with repo link
    },
  ];

  return (
    <section id="projects" className="max-w-4xl mx-auto py-20 px-6">
      {/* Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-10 flex items-center gap-2">
        <FolderGit2 size={28} /> Projects
      </h2>

      {/* Project Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-blue-500/30 transition"
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-sm text-gray-300 mb-4">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-gray-700 rounded-full text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Link */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
            >
              <Github size={18} /> View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
