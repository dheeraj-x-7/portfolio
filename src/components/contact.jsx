import React from "react";

    import { Mail, Linkedin, Github, Code2 } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto py-20 px-6 text-center">
      {/* Section Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-10 flex items-center justify-center gap-2">
        <Mail size={28} /> Contact Me
      </h2>

      <p className="text-gray-300 max-w-2xl mx-auto mb-8">
        I’m always open to new opportunities, collaborations, or just a friendly
        chat. Feel free to reach out to me!
      </p>

      {/* Contact Links */}
      <div className="flex flex-col md:flex-row justify-center gap-6">
        {/* Email */}
        <a
          href="mailto:jangirdheeraj080@gmail.com"
          className="flex items-center gap-3 bg-gray-800 hover:bg-blue-500 px-6 py-3 rounded-xl shadow-md transition-colors duration-300"
        >
          <Mail size={20} /> jangirdheeraj080@gmail.com
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/dheeraj-jangir-64a7a1309"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-gray-800 hover:bg-blue-500 px-6 py-3 rounded-xl shadow-md transition-colors duration-300"
        >
          <Linkedin size={20} /> LinkedIn
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/dheeraj-x-7"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-gray-800 hover:bg-blue-500 px-6 py-3 rounded-xl shadow-md transition-colors duration-300"
        >
          <Github size={20} /> GitHub
        </a>
        <a
  href="https://leetcode.com/dheeraj_x_7/"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3 bg-gray-800 hover:bg-blue-500 px-6 py-3 rounded-xl shadow-md transition-colors duration-300"
>
  <Code2 size={20} /> LeetCode
</a>
      </div>
  



    </section>
    
  );
}
