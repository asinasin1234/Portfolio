import React from "react";
import "./aboutSkill.scss";
import AboutCard from "../AboutCard/AboutCard";
import { skills } from "../../data/data";

function AboutSkill() {
  return (
    <div className="aboutSkill-cont">
      <h1 className="skill-head">Skills</h1>
      <div className="cards-cont">
        {skills.map((skill, index) => (
          <AboutCard name={skill.name} des={skill.des} key={index}/>
        ))}
      </div>
    </div>
  );
}
export default AboutSkill;
