import "./App.scss";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blog";
import Project from "./Pages/Project";
import About from "./Pages/About";
import Layout from "./Layout/Layout";
import ProjectDes from "./Pages/ProjectDescription";

function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/project/:id" element={<ProjectDes/>}/>
      </Route>
    </Routes>
  );
}

export default App;
