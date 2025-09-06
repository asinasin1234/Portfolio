import { useRef } from "react";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import avatar from "../../assets/avatar.avif";
import "./contact.scss";

function Contact() {
  const nameRef = useRef();
  const emailRef = useRef();
  const serviceRef = useRef();
  const helpRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      service: serviceRef.current.value,
      help: helpRef.current.value,
    };
    console.log("form",form);
    
  };

  const showAlert = () => {
alert('Submitted!');
};

  return (
    <div className="contact-cont">
      <Container>
        <Row>
          <Col className="cont-img">
            <div className="cont-img-avatar">
              <img src={avatar} alt="contact-img" />
            </div>
          </Col>
          <Col>
            <div className="cont-titles">
              <h1>Let's Work together</h1>
              <p>
                Let's build something impactfull together-- Whether it's your
                brand, your website, or your next big idea.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubmit} className="cont-form">
                <div className="form-top">
                  <div className="form-input">
                    <label> Name</label>
                    <input type="text" placeholder="name" ref={nameRef} />
                  </div>
                  <div className="form-input">
                    <label>e-mail</label>
                    <input type="text" placeholder="email" ref={emailRef} />
                  </div>
                </div>
                <div className="form-bottom">
                  <div className="form-input">
                    <label htmlFor="">Help needed?</label>
                    <input type="text" ref={serviceRef} />
                  </div>
                  <div className="form-input">
                    <label htmlFor="">How can i help you?</label>
                    <textarea
                      placeholder="    I'd like to enquire about..."
                      ref={helpRef}
                    />
                  </div>
                </div>
                <button className="cont-btn" type="submit" onClick={showAlert}>
                  Submit
                </button>
              </form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
export default Contact;
