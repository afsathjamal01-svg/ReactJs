import React from "react"
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/FurniturePage.css";
import { Container, Row, Col } from "react-bootstrap";
 
import furnitureBanner from "../assets/HomeDecor/banner.webp"
import spiritualImg from "../assets/HomeDecor/spritual.webp";
import WallImg from "../assets/HomeDecor/walldecor.webp";
import mirrorImg from "../assets/HomeDecor/mirror.webp";
import wallartImg from "../assets/HomeDecor/wallart.webp";
import clockImg from "../assets/HomeDecor/clocks.webp";
import reclinerImg from "../assets/Recliners.webp";
import wardrobeImg from "../assets/Wardrobes.webp";
import officeImg from "../assets/OfficeFurniture.webp";
import SectionImg from "../assets/Sectionalsofa.webp"
import ShoeImg from "../assets/ShoeRack.webp"
import cabinetImg from "../assets/Cabinet.webp"
import BarImg from "../assets/BarFurniture.webp"
import StoregeBed from "../assets/storegeBeds.webp"
import ExploreDining from"../assets/ExploreDiningSet.webp";

  const HomeDecor = () => {
  return (
    <div className="furniture-page">

      {/* TITLE */}
      <h2 className="text-center furniture-title">Home Decor</h2>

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

          {/* 1 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={spiritualImg}
              className="category-img"
              alt="spiritual"
            />
            <p className="category-name">Spritual</p>
          </Col>

          {/* 2 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={WallImg}
              className="category-img"
              alt="wall decor"
            />
            <p className="category-name">Wall Decore</p>
          </Col>

          {/* 3 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={mirrorImg}
              className="category-img"
              alt="mirror"
            />
            <p className="category-name">Mirrors</p>
          </Col>

          {/* 4 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={wallartImg}
              className="category-img"
              alt="wall Art"
            />
            <p className="category-name">Wall Art and Paintings</p>
          </Col>

          {/* 5 */}
          <Col md={2} xs={6} className="category-box">
            <img
              src={clockImg}
              className="category-img"
              alt="clock"
            />
            <p className="category-name">Clocks</p>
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

export default HomeDecor;