import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import card1 from "../../assets/card1.png"
import card2 from "../../assets/card2.png"
import card3 from "../../assets/card3.png"
import "./ourwork.css"



function Ourwork() {
  return (
    <section className='aa'>
        <Container>
            <Row>
                    <Col lg={8}>
                        <div className="c-1">
                                <img src={card1} alt="" />
                                <div className="c-1-a">
                                    <h3>Workhub office Webflow <br />Design</h3>
                                    <p>Euismod faucibus turpis eu gravida <br />mi  Pellentesque et velit aliquam </p>
                                </div>
                        </div>
                    
                    </Col>

                          <Col lg={4}>
                                    <div className="c-2">
                                        <img src={card2} alt="" />
        
                                            
                                

                                    </div>
                                    <div className="c-3 mt-5">

                                        <img src={card3} alt="" />
                                    </div>
                          </Col>  

            </Row>
        </Container>
    </section>
  )
}

export default Ourwork