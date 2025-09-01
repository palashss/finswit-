import React from 'react'
import "./work.css"
import { Col, Container, Row } from 'react-bootstrap'
import { FaArrowRight } from "react-icons/fa6";
import Workreusable from '../reusable/Workreusable';
import one from "../../assets/pic 1.png"
import tow from "../../assets/pic 2.png"
import three from "../../assets/pic 3.png"
import four from "../../assets/pic 4.png"

function Work() {
  return (
 <>
     <section className='py'>

        <Container>
                    <Row>
                            <Col lg={4}>
                                <div className="work-prt">
                                    <h2>How we work</h2>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                                </div>
                                        <div className="bton"><a href="">Get in touch with us <FaArrowRight/></a> </div>
                            </Col>
                            
                            <Col lg={{ span :6, offset:1}}>
                            
                                    <Row>
                                            <Workreusable title="Strategy" im={one}/>
                                            <Workreusable title="Wireframing" im={tow}/>
                                            <Workreusable title="Design" im={three}/>
                                            <Workreusable title="StrateDevelopmentgy" im={four}/>
                                    </Row>
                            
                            
                             </Col>

                    </Row>
        </Container>
    </section>
 </>
  )
}

export default Work