import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2>About Me</h2>

      <div style={{display:"flex", justifyContent:"center", gap:"20px"}}>
        <div style={{background:"#1e293b", padding:"20px", borderRadius:"10px"}}>
          <h3>Experience</h3>
          <p>Fresher</p>
        </div>

        <div style={{background:"#1e293b", padding:"20px", borderRadius:"10px"}}>
          <h3>Projects</h3>
          <p>5+ Completed</p>
        </div>
      </div>

      <p style={{marginTop:"20px"}}>
        I am a passionate frontend developer skilled in React.
      </p>
    </section>
  );
};

export default About;