import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import "./testimonials.css"
import men from "../../assets/m-icon.png"
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

function SampleNextArrow(props) {
  const { onClick } = props;
  return (
    <div className='next'
     
      onClick={onClick}
    ><IoIosArrowForward /></div>
  );
}

function SamplePrevArrow(props) {
  const {  onClick } = props;
  return (
    <div className='prev'
      onClick={onClick}
    ><IoIosArrowBack /></div>
  );
}


function Testimonials(
    
) {
     var settings = {
    
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
    return (
        <div>
            <section className='Test'>
                <Container>
                    <Row>
                        <Col lg={3}>
                            <div className="tee">
                                <h3>What our clients say about us</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                            </div>
                        </Col>
                        <Col lg={{span :8,offset: 1}}>
                            <Slider {...settings}>
                                     <div className="">
                                    <h3> "The best agency we’ve worked with so far. They  <br /> understand our product and are able to add new  <br />features with a great focus."</h3>
                                      <div className="main-tee my-5">
                                         <div className="">
                                            <img src={men} alt="" />
                                         </div>
                                            <div className="">
                                                <h6>Jenny Wilson</h6>
                                                <p>Vice President</p>
                                            </div>
                                    </div>
                                 </div>
                                  <div className="">

                                    <h3> "The best agency we’ve worked with so far. They  <br /> understand our product and are able to add new  <br />features with a great focus."</h3>
                                      <div className="main-tee my-5">
                                         <div className="">
                                            <img src={men} alt="" />
                                         </div>
                                            <div className="">
                                                <h6>Jenny Wilson</h6>
                                                <p>Vice President</p>
                                            </div>
                                    </div>
                                 </div>
                                   
                            </Slider>
                            
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    )
}

export default Testimonials