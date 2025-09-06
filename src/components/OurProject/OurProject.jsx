import React from "react";
import "./ourProject.scss";
import { project } from "../../data/data";
import ProjectCard from "../ProjectCard/ProjectCard";
import { Link } from "react-router-dom";

function OurProject({data}) {
    const project=data.project;
  return (
    <div className="ourProject-cont">
      <div className="ourProject-title">
        <h1>{data.heading}</h1>
        <h2>
          {data.subHead}
        </h2>
      </div>
      <div className="cards-cont">
        {project.map((project) => (
          <Link to={`${project.id}`}>
            <ProjectCard
              title={project.title}
              subtitle={project.subTitle || project.body}
              key={project.id}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default OurProject;
