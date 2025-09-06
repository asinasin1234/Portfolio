import React from "react";
import "./aboutCard.scss";

function AboutCard({name, des}) {
  return (
    <div className="about-card">
      <h1>{name}</h1>
      <p>{des}</p>
    </div>
  );
}

export default AboutCard;
