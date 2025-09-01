import React from 'react'
import "./bannar.css"
import { Col, Container, Row } from 'react-bootstrap'
import baan from "../../assets/baan.png"

function Bannar() {
  return (
    <div className='bannar'>
            <Container>
                    <Row>  
                        <Col lg={5}>
                            <div className="ban-one">
                                        <h1>Building stellar websites for early startups</h1>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                                                                                
                                        <div className="btn">
                                            <a href="#">View our work</a>
                                        </div>
                                    

                            </div>
                        </Col>
                        <Col lg={{ span :6, offset :1 }}>
                            <img src={baan} alt="" />
                        </Col>
                    </Row>
            </Container>
    
    
    </div>
  )
}

export default Bannar