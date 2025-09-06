import React, { useEffect, useState } from "react";
import OurProject from "../../components/OurProject/OurProject";

function Blog() {
  const [blog, setBlog] = useState([]);
  const data = {
    heading: "Design Insights & Ideas",
    subHead:
      "These featured projects reflect my passion for  blending strategy with creativity-- Solving real problems through thoughtful design and impactfull thinking.",
    project: blog,
  };
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setBlog(data);
      });
  }, []);
  return (
    <div>
      <OurProject data={data} />
    </div>
  );
}
export default Blog;
