import React from 'react'
import "./blog.css"
import { Col, Container, Row } from 'react-bootstrap'
import Blogresuble from '../resuble2/Blogresuble'
import blg1 from "../../assets/blg1.png"
import blg2 from "../../assets/blg2.png"
import blg3 from "../../assets/blg3.png"
function Blog() {
  return (
          <section className='blog' >
             <Container>
            
              <Row>
                <Col lg={""}>
                    <h2>Our blog</h2>
                       <Row>
                         <Blogresuble tttle="How one Webflow user grew his single person consultancy from $0-100K in 14 months" im={blg1} />    
                        <Blogresuble tttle="How one Webflow user grew his single person consultancy from $0-100K in 14 months" im={blg2}/>    
                        <Blogresuble tttle="How one Webflow user grew his single person consultancy from $0-100K in 14 months" im={blg3}/>  
                      </Row>  
                 
                </Col>
                </Row>
             </Container>
          </section>
  )
}

export default Blog