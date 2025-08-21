export default function Skills() {
  const skills = ["HTML5", "CSS3", "JavaScript", "React.js", "MySQL", "Java", "DSA"];
  return (
    <section id="skills" className="max-w-4xl mx-auto py-20 px-6">
      <h2 className="text-2xl font-bold text-blue-400 mb-4">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill, i) => (
          <div key={i} className="bg-gray-800 p-4 rounded-xl text-center shadow hover:bg-gray-700">
            {skill}
          </div>
        ))}
      </div>
      <p className="mt-4 text-gray-300">
  🚀 Solved <span className="text-blue-400 font-bold">100+</span> problems on LeetCode.
</p>

    </section>
  );
}
