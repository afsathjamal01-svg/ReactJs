import { useState } from "react";
import "../Styles/CategoryList.css";
import {Link} from "react-router-dom"


export default function CategoryList({ close }) {
  const [openCategory,setOpenCategory] = useState(null);

  const toggleDropdown =(name) => {
    setOpenCategory(openCategory === name ? null : name);
  };
  return (
    <div className="category-overlay">
      {/* Header */}
      <div className="category-header">
        <i className="bi bi-arrow-left" onClick={close}></i>
        <span>Categories</span>
      </div>

      {/* List */}
      <div className="category-item">Furniture
        <div className="dropdown">
        <i class="bi bi-chevron-down"onClick={() => toggleDropdown("furniture")}></i>
        
        </div>
        {openCategory === "furniture" && (
        <div className="subcategory">
          <p>Sofas</p>
          <p>Beds</p>
          <p>Tables</p>
        </div>
      )}
      </div>
      <div className="category-item"><span>Sofas & Seating</span>
        <div className="dropdown" > 
        <i class="bi bi-chevron-down" onClick={() => toggleDropdown("sofaseating")}></i>
        
        </div>
        {openCategory === "sofa" && (
        <div className="subcategory">
          <p>Fabric Sofa</p>
          <p>Leather Sofa</p>
          <p>Sofa Set</p>
      </div>
        )}
        </div>
      <div className="category-item">Mattresses
        
        <div className="dropdown">
          <i class="bi bi-chevron-down" onClick={() => toggleDropdown("mattress")}></i>
        </div>
         {openCategory === "mattress" && (
        <div className="subcategory">
          <p>Single</p>
          <p>Double</p>
          <p>King</p>
        </div>
      )}
    </div>
      <div className="category-item">Home Decor
        <div className="dropdown">
          <i class="bi bi-chevron-down"onClick={() => toggleDrpdown("homedecor")}></i>
        </div>
        {openCategory === "mattress" && (
        <div className="subcategory">
          <p>Single</p>
          <p>Double</p>
          <p>King</p>
        </div>
      )}
      </div>
      <div className="category-item">Furnishings
        <div className="dropdown">
          <i class="bi bi-chevron-down"></i>
        </div>
      </div>
      <div className="category-item">Lighting
        <div className="dropdown">
          <i class="bi bi-chevron-down"></i>
        </div>
      </div>
      <div className="category-item">Kitchen & Dining
        <div className="dropdown">
          <i class="bi bi-chevron-down"></i>
        </div>
      </div>
    </div>
  );
}
  