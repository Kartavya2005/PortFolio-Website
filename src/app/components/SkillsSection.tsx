export default function SkillsSection() {
  const skills = [
    { category: "Programming Languages", items: ["HTML", "CSS","Java", "Python", "C++", "JavaScript", "TypeScript"] },
    { category: "Frameworks & Databases", items: ["Springboot","SpringMVC","Node.js", "React.js", "Next.js", "Tailwind", "Hibernate", "SQL", "MongoDB",] },
    { category: "Tools & Plateforms", items: ["Git","AWS","Maven","Postman","Tomcat","PowerBI", "Docker", "Vercel", "Figma", "VS Code"] },
   // { category: "Programming Languages", items: ["HTML", "CSS","Java", "Python", "C++", "JavaScript", "TypeScript"] },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="text-3xl font-bold mb-8 text-center">My Skills</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="bg-muted rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-background rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
