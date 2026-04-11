import React from 'react';

const Experience = () => {
  return (
    <section id="experience">
      <h2>My Skills</h2>

      <div>
        <p>React</p>
        <progress value="80" max="100"></progress>

        <p>JavaScript</p>
        <progress value="75" max="100"></progress>

        <p>CSS</p>
        <progress value="85" max="100"></progress>
      </div>
    </section>
  );
};

export default Experience;