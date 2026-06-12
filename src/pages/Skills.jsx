function Skills() {
  const skills = [
    "React Router",
    "useState",
    "useEffect",
    "List Rendering",
    "JavaScript",
    "CSS",
  ];

  return (
    <div>
      <h1>Skills Learned</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;