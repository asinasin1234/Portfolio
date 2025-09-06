import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import "./navBar.scss";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


function NavBar() {
const navigate = useNavigate();



  return (
    <Navbar className="nav-cont">
      <Container>
        <Nav className="d-flex gap-1">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/project" className="nav-link">
            Project
          </NavLink>
          <NavLink to="/blog" className="nav-link">
            Blog
          </NavLink>
        </Nav>
        <Nav>
          <Button to="/contact" className="nav-btn" variant="light" onClick={()=>navigate("/contact")}>
            Contact
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}
export default NavBar;
