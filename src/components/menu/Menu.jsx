import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import "./menu.css"
import logo from "../../assets/Logo.png"


function Menu () {
  return (
    
   <>
            <Navbar expand="lg" className="Menu_bg">
                  <Container>
                    <Navbar.Brand href="#home">
                      <img src={logo} alt="" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav ">
                      <Nav className="ms-auto nv">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#About us">About us</Nav.Link>
                        <Nav.Link href="#Features">Features</Nav.Link>
                        <Nav.Link href="#Pricing">Pricing</Nav.Link>
                        <Nav.Link href="#FAQ">FAQ</Nav.Link>
                        <Nav.Link href="#Blog">Blog</Nav.Link>
                      </Nav>
                     <div className='but'>
                                <a href="#">Contact us</a>
                     </div>

                    </Navbar.Collapse>
                  </Container>
          </Navbar>
 </>
    
  )
}

export default Menu