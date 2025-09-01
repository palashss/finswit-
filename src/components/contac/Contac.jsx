import React from 'react'
import "./contac.css"
import { Col, Container, Row } from 'react-bootstrap'
import cot from "../../assets/cot.png"

function Contac() {
  return (
    <>

      <section className='contac'>

        <Container>
          <Row className='gx-0'>
            <Col lg={6}>
              <div className="cx">
                <img src={cot} alt="" />
                <div className="overlay">
                  <h2>Building stella r websites for early startups</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                    dolore magna aliqua ut enim.</p>
                </div>
              </div>
            </Col>


            <Col lg={6}>

              <div className="tow d-flex align-items-center justify-content-center">
                <div className="hed p-5" >
                  <h3>Send inquiry</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore.
                  </p>

                  <form>
                    <input
                      type="text"
                      className="form-control mb-4"
                      placeholder="Your Name"
                    />
                    <input
                      type="email"
                      className="form-control mb-4"
                      placeholder="Email"
                    />
                    <input
                      type="text"
                      className="form-control mb-4"
                      placeholder="Paste your Figma design URL"
                    />
                    <button type="submit" className="btn btn-custom w-100">
                      Send an Inquiry
                    </button>
                  </form>

                  <div className="get-in-touch mt-3">
                    <a href="#">Get in touch with us →</a>
                  </div>
                </div>
              </div>
            </Col>



          </Row>
        </Container>

      </section>

    </>
  )
}

export default Contac