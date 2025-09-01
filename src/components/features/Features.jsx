import React from 'react'
import {  Col, Container, Row } from 'react-bootstrap'
import "./features.css"
import Featuresresuble from '../resuble1/Featuresresuble'
import con1 from "../../assets/con1.png"
import con2 from "../../assets/con2.png"
import con3 from "../../assets/con3.png"
import con4 from "../../assets/con4.png"
import con5 from "../../assets/con5.png"
import con6 from "../../assets/con6.png"




function Features() {
  return (
  <section className='features'>

                <Container>
                         <div className="features_tex">
                                
                            <h5>Features</h5>
                            <h4>Design that solves problems, one product at a time</h4>

                         </div>

                         
                            <Col >
                                     <div className="">
                                          < Row >                                             
                                                <Featuresresuble ttle="Uses Client First" em={con1}/>
                                                <Featuresresuble ttle="Uses Client First" em={con2}/>
                                                <Featuresresuble ttle="Template Customization" em={con3}/>                                    
                                                <Featuresresuble ttle="24/7 Support" em={con4}/>
                                                <Featuresresuble ttle="Quick Delivery" em={con5}/>
                                                <Featuresresuble ttle="Hands-on approach" em={con6}/>
                                     
                                            </Row>  
                                     </div>
                                </Col>

                        

                </Container>

  </section>
  )
}

export default Features