import React from "react";
import Hero from "../../components/Hero/Hero";
import NavBar from "../../components/NavBar/NavBar";
import Skill from "../../components/Skills/Skill";
import "./home.scss";

function Home(){
    return(
         <div className="app-cont">
      
      <Hero />
      <Skill />
    </div>
    )
}
export default Home;