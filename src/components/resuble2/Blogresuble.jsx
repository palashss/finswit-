import React from 'react'
import "./blogresuble.css"
import { Card, Col } from 'react-bootstrap'

function Blogresuble({tttle,im}) {
  return (
    
       
            <Col lg={4} >
                <Card className='clon' style={{ width: '18rem' }}>
                  
                  <img src={im} alt="" />
                  <p>19 Jan 2022</p>
                    <Card.Body >
                          
                        <h5>{tttle}</h5>
                        <p>
                           See how pivoting to Webflow changed one person’s sales strategy and allowed him to attract
                        </p>
                        <a href="">Read More</a>
                    </Card.Body>
                </Card>
            </Col>


  
  )
}

export default Blogresuble