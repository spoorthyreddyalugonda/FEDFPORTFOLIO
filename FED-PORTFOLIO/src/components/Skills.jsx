import React from "react";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Python"];

  return (
    <section style={{ padding: "20px", background:"#ffe4e6"
}}>
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;