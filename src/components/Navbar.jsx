import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav>
      <div className="logo">Gopika Portfolio</div>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
        <li>
          <a
            href="https://www.linkedin.com/in/gopika-s-a3b327328"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
