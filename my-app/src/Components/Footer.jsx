import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/footer.css"
import casaCraft from "../assets/casaCraft.webp"
import woodsWorth from "../assets/Woodsworth.webp"
import Mintwud from "../assets/Mintwud.webp"
import Nilkamal from "../assets/Nilkmal.webp"
import godrej from "../assets/Godrej.webp"
import mudramark from "../assets/Mudramark.webp"

function Footer() {
    const brands = [
     { img: casaCraft, tag: "Popular For Sofas" },
    { img: woodsWorth, tag: "Popular For Beds" },
    { img: Mintwud, tag: "Popular For Wardrobes" },
    { img: Nilkamal, tag: "Popular For Recliners" },
    { img:godrej, tag: "Popular For Wardrobes" },
    { img: mudramark, tag: "Popular For Sideboards" },
  ];
    const faqs = [
    {
      q: "What is the most popular furniture style?",
      a: "The most popular furniture styles include rustic farmhouse, modern, glam, and traditional. These styles rarely go out of trend."
    },
    {
      q: "What are the latest trends in furniture?",
      a: "Latest trends include bamboo furniture, denim, jungle prints, multi-functional furniture, unique metal furniture, and artisan-inspired pieces."
    },
    {
      q: "Which wood is best for furniture?",
      a: "Hardwoods like maple, oak, teak, mahogany, walnut, ash, and acacia are some of the most widely used wood types."
    },
    {
      q: "Does mismatched furniture look good in homes?",
      a: "Mismatched furniture can look stylish if each piece shares a common element like colour, style, or material."
    }
  ];

  const tags = [
    "Bar Furniture", "Bean Bags", "Beds", "Bedside Tables", "Book Cases", "Book Shelves",
    "Cabinets", "Centre Tables", "Chairs", "Chaise Loungers", "Chest of Drawers",
    "Crockery Units", "Dining Chairs", "Dining Sets", "Dining Tables", "Dressers",
    "Furniture Care", "Gaming Chairs", "Kids Furniture", "Office Furniture", 
    "Outdoor Furniture", "Recliners", "Sectional Sofas", "Shoe Racks", "TV Units", 
    "Wardrobes"
  ];
  return (
    <>
    <div className="container my-5">

      <h4 className="text-center title">Explore Popular Brands</h4>

      <div className="row mt-4">
        {brands.map((item, index) => (
          <div className="col-md-2 col-6 text-center mb-4" key={index}>
            <div className="brand-card p-3">
              <img
                src={item.img}
                className="brand-img"
                alt="brand logo"
              />
              <small className="text-muted">{item.tag}</small>
            </div>
          </div>
        ))}
      </div>

    </div>
    <div className="container my-5 info-text">

      <h4 className="section-title">Buy Wooden Furniture For Home Online</h4>
      <p>
        Buy furniture online @Pepperfry, India's largest home shopping destination 
        offering a wide range of home and office furniture online. Choosing the right
        furniture for your home online will add elegance and functionality to your
        interior décor, while also being cost-effective and long-lasting.
      </p>

      <h4 className="section-title mt-5">Exclusive Range of Furniture Online</h4>
      <p>
        Pepperfry offers the widest range of stylish and functional furniture online in India. 
        As the premier destination for home furniture shopping, we provide exclusive pieces 
        to suit every space. Our living rooms feature everything from contemporary metal and 
        wooden centre tables to plush sofas and modular chairs.
      </p>

    </div>
    
    <div className="container my-5 faq-container">
      <h4 className="faq-title">Frequently Asked Questions (FAQs) on Furniture</h4>

      {faqs.map((item, index) => (
        <div key={index} className="faq-item mt-4">
          <h6 className="faq-question">{index + 1} {item.q}</h6>
          <p className="faq-answer">{item.a}</p>
        </div>
      ))}

      <h5 className="most-searched-title mt-5">Most Searched In Furniture</h5>

      <div className="tags-container mt-3">
        {tags.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <div className="footer container-fluid mt-5 pt-4">

      <div className="container">
        <div className="row">

          {/* Corporate */}
          <div className="col-md-3 col-6 mb-4">
            <h6 className="footer-title">Corporate</h6>
            <ul className="footer-list">
              <li>About Us</li>
              <li>Corporate Governance</li>
              <li>Pepperfry in the News</li>
              <li>Careers</li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-md-3 col-6 mb-4">
            <h6 className="footer-title">Useful Links</h6>
            <ul className="footer-list">
              <li>Explore Gift Cards</li>
              <li>Buy in Bulk</li>
              <li>Discover Our Brands</li>
              <li>Check Out Our Blog</li>
              <li>Find a Store</li>
            </ul>
          </div>

          {/* Partner With Us */}
          <div className="col-md-3 col-6 mb-4">
            <h6 className="footer-title">Partner With Us</h6>
            <ul className="footer-list">
              <li>Sell on Pepperfry</li>
              <li>Become a Franchisee</li>
              <li>Become a Channel Partner</li>
              <li>Our Marketplace Policies</li>
            </ul>
          </div>

          {/* Need Help */}
          <div className="col-md-3 col-6 mb-4">
            <h6 className="footer-title">Need Help?</h6>
            <ul className="footer-list">
              <li>FAQs</li>
              <li>Policies</li>
              <li>Contact Us</li>
            </ul>
          </div>

        </div>
        <div class="follow-us">
  <h4>Like What You See? Follow us Here</h4>

  <div class="social-icons">
    <a href="#"><i class="bi bi-instagram"></i></a>
    <a href="#"><i class="bi bi-facebook"></i></a>
    <a href="#"><i class="bi bi-pinterest"></i></a>
    <a href="#"><i class="bi bi-linkedin"></i></a>
    <a href="#"><i class="bi bi-youtube"></i></a>
    <a href="#"><i class="bi bi-twitter"></i></a>
  </div>
</div>


        {/* Bottom Note */}
        <div className="text-center footer-bottom mt-4 pb-3">
          © 2025 Your Furniture Store. All Rights Reserved.
        </div>

      </div>
 
    </div>
    </>
  );   
    
}

export default Footer
