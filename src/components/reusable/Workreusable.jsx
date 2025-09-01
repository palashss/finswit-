import React from 'react'

import { Col } from 'react-bootstrap'
import "./workreusable.css"

function Workreusable ({title,im}) {
    return (
        <>

            <Col lg={6}>

           <div className="pii">    
                <img src={im} alt="" />
                <h3>{title}</h3>
                <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p></div>

            </Col>

        </>
    )
}

export default Workreusable