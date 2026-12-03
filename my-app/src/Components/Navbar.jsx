 import  { useState } from 'react'
import "../Styles/Navbar.css"
import { useNavigate, Link } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css";

import { Container, Navbar as BsNavbar, Nav } from "react-bootstrap";
import TopStrip from "../service/TopStrip";
import stripMessages from "../data/stripText";
import LoginPopup from "../service/LoginPopup";
import CategoryList from "../Pages/categoryList"
import logo from "../assets/logo.png"
import mobilelogo from "../assets/moble-logo.svg"
import userIcon from "../assets/Contact.svg"
import storeIcon from "../assets/home.webp"
import heartIcon from "../assets/heart.svg"
import cartIcon from "../assets/cart.webp"
import CategoryDropdown from "../Components/CategoryDropdown"




const AppNavbar = ( cartCount) => {
  const [openDropdown,setOpenDropdown] = useState(false)
  const[popupOpen,setPopupOpen] =useState(false)
    const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
const furnitureList = [
  "Sofa",
  "Chair",
  "Table",
  "Bed",
  "Almirah",
  "Dining Table",
  "Office Chair"
];

  
   
   const navigate = useNavigate();
   const handleSearch = () => {
  setShowResults(true);
};
  
const filteredFurniture = furnitureList.filter(item =>
  item.toLowerCase().includes(searchTerm.toLowerCase())
);
    
 
 const [showCategory,setShowCategory] = useState(false)


  return (
    <div>

      <TopStrip messages={stripMessages} />

      {/* HEADER */}
      <BsNavbar bg="white" expand="lg" className="py-1 border-bottom shadow-sm">
        <Container className="hide-mobile" >
          <Nav className="me-auto small-links ">
            <Nav.Link href="#"className="hide-mobile">SELL ON PEPPERFRY</Nav.Link>
            <Nav.Link href ="#"className="hide-mobile">BECOME A FRANCHISEE</Nav.Link>
            <Nav.Link href ="#"className="hide-mobile">BUY IN BULK</Nav.Link>
            <Nav.Link href ="#"className="hide-mobile">GIFT CARDS</Nav.Link>
            <Nav.Link href ="#"className="hide-mobile">CONTACT US</Nav.Link>
          </Nav>
        </Container>
      </BsNavbar>

      <header className="main-nav">
        <div className="container nav-top">
        
          <i onClick={() => setShowCategory(true)} class="bi bi-list menu"></i>
          <img className="mobile-logo"
          src={mobilelogo}
          alt="mobile logo"/>
          {showCategory && (
                  <CategoryList close={() => setShowCategory(false)} />
                )}
         <div className="simple-search search-wrapper hide-mobile">
           

      <input
        type="text"
       placeholder="Search"
        value={searchTerm}
        onChange={(e) => {
      setSearchTerm(e.target.value);
      setShowResults(true);
    }}
  />
  <i
    className="bi bi-search"
    onClick={handleSearch}
    style={{ cursor: "pointer" }}
  ></i>
      {showResults && searchTerm && (
  <div className="search-results">
    {filteredFurniture.length > 0 ? (
      filteredFurniture.slice(0, 6).map((item, index) => (
        <div key={index} className="search-item">
          {item}
        </div>
      ))
    ) : (
        <div className="search-item">No results found</div>
      )}
    </div>
  )}
   
</div>
 <div className="mobile-search-icon d-md-none" onClick={() => setMobileSearchOpen(true)}>
  <i className="bi bi-search icon" style={{ fontSize: "22px" }}></i>
</div>


<div className={`mobile-search-slide ${mobileSearchOpen ? "show" : ""}`}>
  <div className="mobile-search-header">
    <i className="bi bi-arrow-left" onClick={() => setMobileSearchOpen(false)}></i>
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  {searchTerm && (
    <div className="mobile-search-results">
      {filteredFurniture.map((item, index) => (
        <div key={index} className="mobile-search-item">{item}</div>
      ))}
    </div>
  )}
</div>
             

          
          <div className="logo-col hide-mobile">
            <img className="brand-logo" src={logo} alt="brand" />
          </div>

          {/* Icons */}
          <div className="nav-icons">
            <div className="icon-group popup-wrapper"
            onMouseEnter={() => setPopupOpen(true)}
            onMouseLeave={() => setPopupOpen(false)}>
              <span className="top-text signup-text hide-mobile">Sign Up Now</span>
              <Link to="#"
                className="sub-text credits-text hide-mobile"
                 onClick={(e) => e.preventDefault()}
              >
                Get Instant Rs. 10,000 Credits!
               </Link>

            {popupOpen && <LoginPopup closePopup={() => setPopupOpen(false)} />}
              </div>
            <Link to="/login" className="icon-link hide-mobile">
            <img src={userIcon} className="icon-img" />
           </Link>


            <div className="icon-group">
              <span className="top-text cat-item hide-mobile">Find a</span>
              <span className="sub-text cat-item hide-mobile">Store</span>
            </div>
             
            <Link to="/store" className="icon-link hide-mobile">
    <img src={storeIcon} className="icon-img" />
  </Link>

  <Link to="/wishlist" className="icon-link">
    <img src={heartIcon} className="icon-img" />
  </Link>

  <Link to="/cart" className="cart-wrapper">
  
  
    <img src={cartIcon} className="icon-img"  alt="cart"/>
    {cartCount >  0 && (
      <span className= "cart-count">{cartCount}</span>
    )}
  
  </Link>
          </div>
        </div>
 <div className="category-navbar shadow-sm bg-white  hide-mobile">
      <Nav className="justify-content-center gap-4 fw-semibold py-2">
       <div onMouseEnter={() => setOpenDropdown(true)}
        onMouseLeave={() => setOpenDropdown(false)} >
        <Nav.Link as={Link} to="/" className="category-link">
          Furniture
          </Nav.Link>
         {openDropdown && <CategoryDropdown open={openDropdown}/>}
         </div>
        <Nav.Link as={Link} to="/sofa-seating" className="category-link"
        onMouseEnter={() => setOpenDropdown(true)}
        onMouseLeave={() => setOpenDropdown(false)}
        >Sofas & Seating</Nav.Link>
        <Nav.Link as={Link} to="/mattresses" className="category-link">Mattresses</Nav.Link>
        <Nav.Link as={Link} to="/home-decor" className="category-link">Home Decor</Nav.Link>
        <Nav.Link as={Link} to="/" className="category-link">Furnishings</Nav.Link>
        <Nav.Link as={Link} to="/" className="category-link">Lamps & Lighting</Nav.Link>
        <Nav.Link as={Link} to="/" className="category-link">Kitchen & Dining</Nav.Link>
        <Nav.Link as={Link} to="/" className="category-link">Luxury</Nav.Link>
        <Nav.Link as={Link} to="/" className="category-link">Modular</Nav.Link>
      </Nav>
    </div>
         
      </header>
    </div>
  )
};

export default AppNavbar;
