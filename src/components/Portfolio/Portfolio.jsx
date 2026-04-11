import React from 'react';


const Portfolio = () => {
  return (
    <section id="portfolio">
      <h2>My Projects</h2>

      <div>

        {/* Project 1 */}
        <div>
          <h3>Portfolio Website</h3>

          <button onClick={() => window.open("https://github.com/shwetasharma44100-tech/weather")}>
           GitHub
          </button>

          <button onClick={() => window.open("https://your-live-site.com")}>
            Live Demo
          </button>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;