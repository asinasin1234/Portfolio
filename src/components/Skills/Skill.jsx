import React, { useState } from "react";
import code from "../../assets/code.avif";
import "./skill.scss";
import { RiArrowDropDownLine } from "react-icons/ri";

function Skill() {
  const [toggle, setToggle] = useState(null);

  const skills = [
    {
      title: "React",
      content:
        "React.js is a library for building user interfaces(UIs) for web and moblile applications. It's core purpose is to help  developers create interactive and dynamic UIs efficiently.",
    },
    {
      title: "Java Script",
      content:
        "JavaScript is a programming language and core technology of the web platform, alongside HTML and CSS.",
    },
    {
      title: "Node.js",
      content:
        "Node.js is an open-source and cross-platform JavaScript runtime environment. It is a popular tool for almost any kind of project.",
    },
  ];
  const handleToggle = (index) => {
    setToggle(toggle === index ? null : index);
  };
  return (
    <div className="skill-cont">
      <div className="skills">
        <div className="skill-head">
          <h1>My Skills</h1>
          <p>
            MERN stack student passionate about building dynamic, full-stack web
            applications.
          </p>
        </div>
        {skills.map((skills, index) => (
          <div className="skill-each" key={index}>
            <div className="skill-title" onClick={() => handleToggle(index)}>
              <h3>{skills.title}</h3>
              <div className={`arrow ${toggle === index ? "open" : ""}`}>
                <RiArrowDropDownLine size={30} />
              </div>
            </div>

            <div className={`skill-content ${toggle === index ? "open" : ""}`}>
              <p>{skills.content}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="skill-img">
        <img src={code} alt="skill-image" />
      </div>
    </div>
  );
}
export default Skill;
