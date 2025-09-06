import React from "react";
import "./projectCard.scss";
import proj from "../../assets/proj.png";

function ProjectCard({title, subtitle}) {
  return (
    <div className="project-card">
      <div className="project-img">
        <img src={proj} alt="project-image" />
      </div>
      <div className="project-des">
        <h1>{title}</h1>
        <h3>
          {subtitle}
        </h3>
      </div>
    </div>
  );
}
export default ProjectCard;

