import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import avatar from "../../assets/avatar.avif";
import "./hero.scss";

function Hero() {
  return (
    <section className="hero-cont">
      <Container>
        <Row className="row-cont">
          <Col className="col-one">
            <div className="hero-name">
              <span>Asin</span>
              <h1>SoftWare</h1>
            </div>
          </Col>
          <Col className="hero-img">
            <img src={avatar} alt="avatar" />
          </Col>
          <Col>
            <div className="hero-prof">
              <h1>Developer</h1>
              <p>I'm a MERN stack Developer</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default Hero;
