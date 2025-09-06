import React from "react";
import OurProject from "../../components/OurProject/OurProject";
import { project } from "../../data/data";

function Project() {
const data={
    heading:"FEATURED PROJECT",
    subHead:"These featured projects reflect my passion for blending strategy with creativity-- Solving real problems through thoughtful design and impactfull thinking.",
    project: project, 
}

  return (
    <div>
      <OurProject data={data} />
    </div>
  );
}
export default Project;
