import React from "react";
function Projects() {
  const projects = [
    {
      title: "Online Shopping System (DSA)",
      description:
        "Developed an online shopping system using data structures concepts including searching, sorting, and efficient product management.",
      github: "https://github.com/spoorthyreddyalugonda/dsproject",
      demo: "https://spoorthyreddyalugonda.github.io/dsproject/"
    },
    {
      title: "Portfolio Website",
      description:
        "Built a responsive portfolio website using HTML and CSS showcasing my skills and projects.",
      github: "https://github.com/spoorthyreddyalugonda/spoorthy-portfolio",
      demo: "https://spoorthyreddyalugonda.github.io/spoorthy-portfolio/"
    },
    {
      title: "Cafe Website",
      description:
        "Designed a modern cafe website using HTML,CSS and JAVASCRIPT.",
      github: "https://github.com/spoorthyreddyalugonda/spoorthy-project2",
      demo: " https://spoorthyreddyalugonda.github.io/spoorthy-project2/"

    },
    {
      title: "Tourist website",
      description:
        "This website i about people can explore more places with different types foods famous in that places with packages.",
      github: "https://github.com/spoorthyreddyalugonda/spoorthy-project",
      demo: "https://spoorthyreddyalugonda.github.io/spoorthy-project/"
    }
  ];

  return (
    <section className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="buttons">
              {project.github !== "#" && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}

              {project.demo !== "#" && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;