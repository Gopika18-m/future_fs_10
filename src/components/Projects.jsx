import React from "react";

function Projects() {
  return (
    <section id="projects" className="projects-section section">
      <h2>My Projects</h2>
      <div className="projects-container">
        <div className="project-card">
          <h3>MandiMart</h3>
          <p>Web app for street vendors to source raw materials efficiently.</p>
        </div>
        <div className="project-card">
          <h3>Air Quality Monitor</h3>
          <p>Low-cost air quality monitoring system for real-time data.</p>
        </div>
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Interactive portfolio built with React & backend integration.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
