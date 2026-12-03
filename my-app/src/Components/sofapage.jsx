import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/FurniturePage.css";
import { Container, Row, Col } from "react-bootstrap";
 import {Link} from "react-router-dom"
import Sofabanner from "../assets/Sofaimages/SofaBanner.webp"
import sofaImg from "../assets/Sofaimages/sofa.webp";
import  sofaSetImg from "../assets/Sofaimages/sofasets.webp";
import sofaCumImg from "../assets/Sofaimages/sofaCumbed.webp";
import RecImg from "../assets/Sofaimages/Reclines.webp";
import ChaiseImg from "../assets/Sofaimages/Chaise.webp";
import accentImg from "../assets/Sofaimages/accentChair.webp";
import wardrobeImg from "../assets/Wardrobes.webp";
import officeImg from "../assets/OfficeFurniture.webp";
import SectionImg from "../assets/Sectionalsofa.webp"
import ShoeImg from "../assets/ShoeRack.webp"
import cabinetImg from "../assets/Cabinet.webp"
import BarImg from "../assets/BarFurniture.webp"
import StoregeBed from "../assets/storegeBeds.webp"
import ExploreDining from"../assets/ExploreDiningSet.webp";
 
function sofapage() {
  return (
    
      <div className="Furniture-page">
           
      {/* TITLE */}
      <h2 className="text-center furniture-title">Sofa and seating</h2>

      {/* TOP BANNER IMAGE */}
      <Container fluid className="mt-3">
        <img
          src={Sofabanner}
          alt="Furniture Banner"
          className="furniture-banner"
        />
      </Container>

      {/* SHOP BY CATEGORY */}
      <h3 className="text-center category-title">Shop By Categories</h3>

      <Container className="category-section">
        <Row>

          
          <Col md={2} xs={6} className="category-box">
          <Link to='/sofas' className="cate">
            <img
              src={sofaImg}
              className="category-img"
              alt="sofas"
              />
              </Link>
           <p className="category-name">Sofas</p>
           
          </Col>
             
          {/* 2 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={sofaSetImg}
              className="category-img"
              alt="beds"
            />
            <p className="category-name">Sofa Sets</p>
          </Col>

          {/* 3 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={sofaCumImg}
              className="category-img"
              alt="dining sets"
            />
            <p className="category-name">Sofa Cum Beds</p>
          </Col>

          {/* 4 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={RecImg}
              className="category-img"
              alt="study table"
            />
            <p className="category-name">Recliners</p>
          </Col>

          {/* 5 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={ChaiseImg}
              className="category-img"
              alt="center table"
            />
            <p className="category-name">Chaise Loungers</p>
            </Col>
            <Col md={2} xs={6} className="category-box">
            <img
              src={accentImg}
              className="category-img"
              alt="Recliners"
            />
            <p className="category-name">Accent Chairs</p>
          </Col>
            <Col md={2} xs={6} className="category-box">
            <img
              src={SectionImg}
              className="category-img"
              alt="sectional sofa"
            />
            <p className="category-name">Sectional Sofas</p>
          </Col>
           <Col md={2} xs={6} className="category-box">
            <img
              src={wardrobeImg}
              className="category-img"
              alt="wardrobes"
            />
            <p className="category-name">Wardrobes</p>
          </Col>
           <Col md={2} xs={6} className="category-box">
            <img
              src={officeImg}
              className="category-img"
              alt="office furniture"
            />
            <p className="category-name">Office Furniture</p>
          </Col>
          <Col md={2} xs={6} className="category-box">
            <img
              src={ShoeImg}
              className="category-img"
              alt="shoe racks"
            />
            <p className="category-name">Shoe Racks</p>
          </Col>
          <Col md={2} xs={6} className="category-box">
            <img
              src={cabinetImg}
              className="category-img"
              alt="cabinets"
            />
            <p className="category-name">Cabinets&Slideboards</p>
          </Col>
          <Col md={2} xs={6} className="category-box">
            <img
              src={BarImg}
              className="category-img"
              alt="bar furniture"
            />
            <p className="category-name">Bar Furniture</p>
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
};

export default sofapage


 