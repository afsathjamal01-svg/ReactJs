import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/FurniturePage.css";
import { Container, Row, Col } from "react-bootstrap";
 
import MattressBanner from "../assets/Mattresses/mattress.webp"
import kingImg from "../assets/mattresses/kingSize.webp";
import QueenImg from "../assets/mattresses/queenSize.webp";
import singleImg from "../assets/mattresses/SingleSize.webp";
import foldImg from "../assets/mattresses/folderable.webp";
import cribImg from "../assets/mattresses/crib.webp";
import protectImg from "../assets/mattresses/protect.webp";
 
import StoregeBed from "../assets/storegeBeds.webp"
import ExploreDining from"../assets/ExploreDiningSet.webp";
 
function Mattrespage() {
  return (
    
      <div className="furniture-page">
           
      {/* TITLE */}
      <h2 className="text-center furniture-title">Mattresses</h2>
           <p className= "text-center">Experience ultimate comfort with Pepperfry's extensive collection of mattresses , designed for every sleeping preference and budget. From memory foam mattresses to orthopaedic options, our range ensures restful nights and energised mornings. Choose the best mattress from various sizes, materials, and firmness levels that suit Indian homes and lifestyles. Each mattress combines quality craftsmanship with innovative technology, offering exceptional value. Whether you need space-saving foldable designs or luxurious king-size comfort, Pepperfry delivers the ideal sleep solution right to your doorstep.</p>
      {/* TOP BANNER IMAGE */}
      <Container fluid className="mt-3">
        <img
          src={MattressBanner}
          alt="Furniture Banner"
          className="furniture-banner"
        />
      </Container>

      {/* SHOP BY CATEGORY */}
      <h3 className="text-center category-title">Shop By Categories</h3>

      <Container className="category-section">
        <Row>

          {/* 1 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={kingImg}
              className="category-img"
              alt="mattress"
            />
            <p className="category-name">King Size Mattresses</p>
          </Col>

          {/* 2 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={QueenImg}
              className="category-img"
              alt="mattresses"
            />
            <p className="category-name">Queen Size Mattresses</p>
          </Col>

          {/* 3 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={singleImg}
              className="category-img"
              alt="mattresses"
            />
            <p className="category-name">Single Size Mattresses</p>
          </Col>

          {/* 4 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={foldImg}
              className="category-img"
              alt="mattress"
            />
            <p className="category-name">Foldable Mattresses</p>
          </Col>

          {/* 5 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={cribImg}
              className="category-img"
              alt="mattress"
            />
            <p className="category-name">Crib Mattresses</p>
            </Col>
            <Col md={2} xs={6} className="category-box">
            <img
              src={protectImg}
              className="category-img"
              alt="mattress"
            />
            <p className="category-name">Mattres Protectors</p>
          </Col>
          </Row>
           </Container> 
       <div className="mania-offers container mt-5">
  <div className="row">
    <div className="col-md-6">
      <img 
        src={StoregeBed}
        alt="Storage Beds" 
        className="img-fluid mania-img"
      />
    </div>

    <div className="col-md-6">
      <img 
        src={ExploreDining}
        alt="Dining Sets" 
        className="img-fluid mania-img"
      />
    </div>
  </div>
</div>

    </div>
    
  )
}

export default Mattrespage
