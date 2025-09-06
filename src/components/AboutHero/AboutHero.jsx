import React from "react";
import "./aboutHero.scss";
import { Col, Container, Row } from "react-bootstrap";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import avatar from "../../assets/avatar.avif";

function AboutHero() {
  return (
    <div className="abtHr-cont">
      <Container>
        <Row>
          <Col className="abt-content">
            <h1>ABOUT ME</h1>
            <div>
              <h3>Asin</h3>
              <p>
                I’m a passionate MERN stack student, eager to build dynamic web
                applications, continuously learning modern technologies, and
                improving problem-solving skills to grow into a creative,
                efficient, and professional full-stack developer.
              </p>
            </div>
            <div className="social">
              <a href="https://www.linkedin.com/in/asin-a-aba959274/">
                <FaLinkedin size={30}/>
              </a>
              <a href="https://www.instagram.com/_.assiiiiii____/">
                <FaInstagram size={30}/>
              </a>
              <a href="https://github.com/asinasin1234">
                <FaGithub size={30}/>
              </a>
            </div>
          </Col>
          <Col className="avatar-cont">
          <div className="avatar">
            <img src={avatar} alt="about-image"/>
          </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
export default AboutHero;
