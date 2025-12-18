import { Link } from "react-router-dom";
import "../Styles/CategoryDropdown.css";

const CategoryDropdown = ({ open, onClose }) => {
  return (
    <div className={`category-menu ${open ? "show" : ""}`}>
      <div className="menu-section">
        <h4>Sofas</h4>
        <Link to="/Sofas/3-seater">3 seater sofas</Link>
        <Link to="/Sofsa/2-seater">2 Seater sofas</Link>
        <Link to="/Sofas/1-seater">1 Seater sofas</Link>
        <Link to="/Sofas/sets">Sofa sets</Link>
      </div>

      <div className="menu-section">
        <h4>Recliners</h4>
        <Link to="/Recliners/3-seater">1 Seater Recliners</Link>
        <Link to="/Recliners/2-seater">2 Seater Recliners</Link>
        <Link to="/Recliners/3-seater">3 seater Recliners</Link>
        <Link to="/Recliners/sets">Recliner sets</Link>
      </div>

      <div className="menu-section">
        <h4>Chairs</h4>
        <Link to="/ Chairs/Arm">Arm Chairs</Link>
         <Link to="/Chairs/Rock">Rocking Chairs</Link>
        <Link to="/Chairs/Fold">Folding Chairs</Link>
        <Link to="/Chairs/Iconic">Iconic Chairs</Link>
        <Link to="/ Chairs/Cafe">Cafe Chairs</Link>
      </div>
      <div className="menu-section">
        <h4>Centre Tables</h4>
        <Link to="/Tables/Cofee">Cofee Tables</Link>
         <Link to="/Tables/Cofee">Cofee Table sets</Link>
          <Link to="/Tables/Cofee">Nesting Tables</Link>
         
      </div>

      <div className="menu-section">
        <h4>Dining</h4>
        <Link to="/dining/4-seater">4 Seater</Link>
        <Link to="/dining/6-seater">6 Seater</Link>
        <Link to="/dining/8-seater">8 Seater</Link>
        <Link to="/dining/2-seater">2 Seater</Link>
        
      </div>
        <div className="menu-section">
        <h4>Beds</h4>
        <Link to="/beds/queen">Queen Size Beds</Link>
         <Link to="/beds/king">King Size Beds</Link>
         <Link to="/beds/sinle">Single Beds</Link>
         <Link to="/beds/poster">Poster Beds</Link>
         <Link to="/beds/fold">Folding Beds</Link>
         
      </div>
      <div className="menu-section">
        <h4>Wardrobes</h4>
        <Link to="/Wardrobes">1 Door wardrobes</Link>
        <Link to="/Wardrobes">2 Door wardrobes</Link>
         <Link to="/Wardrobes">3 Door wardrobes</Link>
         <Link to="/Wardrobes">4 Door wardrobes</Link>
         <Link to="/Wardrobes"> 4+ Door wardrobes</Link>
         <Link to="/Wardrobes">Sliding Door</Link>
         
      </div>
      <div className="menu-section">
        <h4>study Tables</h4>
        <Link to="/Study">Writing Tables</Link>
        <Link to="/Study">Computer Tables</Link>
        <Link to="/Study">Writing Tables</Link>
        <Link to="/Study">Writing Tables</Link>
        <Link to="/Study">Writing Tables</Link>
        
      </div>
      <div className="menu-section">
        <h4>Outdoor</h4>
        <Link to="/outdoor">swings</Link>
        <Link to="/outdoor">swings</Link>
        <Link to="/outdoor">swings</Link>
        <Link to="/outdoor">swings</Link>
        <Link to="/outdoor">swings</Link>
         
      </div>
      <div className="menu-section">
        <h4>Sectional sofas</h4>
        <Link to="/sectional">LHS Sectionals</Link>
        <Link to="/sectional">LHS Sectionals</Link>
        <Link to="/sectional">LHS Sectionals</Link>
      </div>
      <div className="menu-section">
        <h4>Sofa Chairs</h4>
        <Link to="/sofaChair"> Wing Chairs</Link>
        <Link to="/sofaChair"> Wing Chairs</Link>
        <Link to="/sofaChair"> Wing Chairs</Link>
        <Link to="/sofaChair"> Wing Chairs</Link>
      </div>
      <div className="menu-section">
        <h4>Gaming Chairs</h4>
        
      </div>
      <div className="menu-section">
        <h4>side Tables</h4>
        <Link to="/tables">End Tables</Link>
        <Link to="/tables"> C shaped Tables</Link>
        <Link to="/tables"> Console Tables</Link>
        <Link to="/tables">Nest of Tables</Link>
      </div>
      <div className="menu-section">
        <h4>Kids and Teens</h4>
        <Link to="/cribes">Cribes</Link>
         <Link to="/cribes">Beds</Link>
          <Link to="/cribes">Bunk beds</Link>
           <Link to="/cribes">study</Link>
        </div>
    </div>
  );
};

export default CategoryDropdown;
