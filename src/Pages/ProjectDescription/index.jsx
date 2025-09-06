import React from "react";
import { Col, Container, Row } from "react-bootstrap";

import "./projectDes.scss";
import { project } from "../../data/data";
import { useParams } from "react-router-dom";

export default function ProjectDes() {
    const {id}= useParams();
    const projectDes=project.find((pro)=>pro.id===parseInt(id))
  return (
    <div className="detail-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <img src={projectDes.img} alt="card" className="detail-img" />
            <h1 className="detail-title">{projectDes.title}</h1>
            <p className="detail-des mt-3">
             {projectDes.desc}
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
