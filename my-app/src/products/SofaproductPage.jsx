import React, { useEffect, useState } from "react";
 import {useNavigate} from "react-router-dom"
import "../Styles/ProductCard.css";

const SofaProductPage = ({ addToCart }) => {
  const navigate = useNavigate();
  const [sofas, setSofas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => {
        const sofaItems = data.products.filter(
          item => item.category === "sofa"
        );
        setSofas(sofaItems);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="sofa-page">
      <h2 className="page-title">Sofas</h2>

      <div className="sofa-grid">
        {sofas.map(sofa => (
          <div className="sofa-card" key={sofa.id}>
            <img src={sofa.image} alt={sofa.name} />
            <h4>{sofa.name}</h4>
            <p className="price">₹{sofa.price}</p>
             <button
            onClick={() => {
              addToCart(sofa);
              navigate("/cart");
            }}
          >
            Add to Cart
          </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SofaProductPage;
