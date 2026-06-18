import React from "react";

function About() {
  return (
    <section className="About">
      <h2>About Me</h2>
      <img src="./src/assets/WhatsApp Image.jpeg" alt="img" width="250px" height="250px" style={{
          borderRadius: "50%",
          objectFit: "cover",
        }}
></img>
      <p>
        I am a Computer Science Engineering student passionate about
        web development and learning React.
      </p>
    </section>
  );
}

export default About;