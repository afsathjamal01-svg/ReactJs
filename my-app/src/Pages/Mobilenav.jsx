import {useState} from "react"
import {Link} from "react-router-dom"
import CategoryList from "../Pages/categoryList";
import "../Styles/MobileNav.css";





export default function MobileNav() {
  const[showCategory,setShowCategory] = useState(false);

  return (
    <>
     <div className="mobile-nav">
        <Link to="/"className="nav-item">
          <i className="bi bi-house"></i>
          <span>Home</span>
        </Link>

        <Link to="account"className="nav-item">
          <i className="bi bi-person"></i>
          <span>My Account</span>
        </Link>

        <div className="nav-item">
          <i className="bi bi-suitcase-lg"></i>
          <span>Gift Cards</span>
        </div>

        <div className="nav-item">
          <i className="bi bi-geo-alt"></i>
          <span>Stores</span>
        </div>

        <div
          className="nav-item"
          onClick={() => setShowCategory(true)}
        >
          <i className="bi bi-grid"></i>
          <span>Categories</span>
        </div>
      </div>

      {showCategory && (
        <CategoryList close={() => setShowCategory(false)} />
      )}
    </>
  );
}