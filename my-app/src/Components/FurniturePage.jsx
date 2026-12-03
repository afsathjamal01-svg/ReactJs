import React from "react"
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/FurniturePage.css";
import { Container, Row, Col } from "react-bootstrap";
 import {Link} from "react-router-dom"
import furnitureBanner from "../assets/furniture.webp"
import sofaImg from "../assets/Sofa.webp";
import bedImg from "../assets/Beds.webp";
import diningImg from "../assets/DiningSet.webp";
import studyImg from "../assets/studyTable.webp";
import centreImg from "../assets/CentreTable.webp";
import reclinerImg from "../assets/Recliners.webp";
import wardrobeImg from "../assets/Wardrobes.webp";
import officeImg from "../assets/OfficeFurniture.webp";
import SectionImg from "../assets/Sectionalsofa.webp"
import ShoeImg from "../assets/ShoeRack.webp"
import cabinetImg from "../assets/Cabinet.webp"
import BarImg from "../assets/BarFurniture.webp"
import StoregeBed from "../assets/storegeBeds.webp"
import ExploreDining from"../assets/ExploreDiningSet.webp";
 
  const FurniturePage = () => {
  return (

    <div className="furniture-page">
       
      {/* TITLE */}
      <h2 className="text-center furniture-title">Furniture</h2>
           
      {/* TOP BANNER IMAGE */}
      <Container fluid className="mt-3">
        <img
          src={furnitureBanner}
          alt="Furniture Banner"
          className="furniture-banner"
        />
      </Container>

      {/* SHOP BY CATEGORY */}
      <h3 className="text-center category-title">Shop By Categories</h3>

      <Container className="category-section">
        <Row>

          
          <Col md={2} xs={6} className="category-box">
          <Link to ="/sofas">
            <img
              src={sofaImg}
              className="category-img"
              alt="sofas"
            />
            </Link>
            <p className="category-name">Sofas</p>
          </Col>
           
          
          <Col md={2} xs={6} className="category-box">
            <img
              src={bedImg}
              className="category-img"
              alt="beds"
            />
            <p className="category-name">Beds</p>
          </Col>
          
          {/* 3 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={diningImg}
              className="category-img"
              alt="dining sets"
            />
            <p className="category-name">Dining Sets</p>
          </Col>

          {/* 4 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={studyImg}
              className="category-img"
              alt="study table"
            />
            <p className="category-name">Study Tables</p>
          </Col>

          {/* 5 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={centreImg}
              className="category-img"
              alt="center table"
            />
            <p className="category-name">Centre Tables</p>
            </Col>
            <Col md={2} xs={6} className="category-box">
            <img
              src={reclinerImg}
              className="category-img"
              alt="Recliners"
            />
            <p className="category-name">Recliners</p>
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
  );
};

export default FurniturePage;