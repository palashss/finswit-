import React from 'react'
import { Card, Col } from 'react-bootstrap'
import "./featuresresuble.css"

function Featuresresuble ({ttle,em}) {
    return (
        <Col lg={4}>

            <Card style={{ width: '18rem' }}>

                <Card.Body className='c-body'>
                    <img src={em} alt="" />
                    <h4> {ttle}</h4>
                    <p>
                        Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.


                    </p>
                </Card.Body>
            </Card>

        </Col>

    )
}

export default Featuresresuble