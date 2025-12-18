import React from "react";
import "../Styles/ProductCard.css";  

const sofaProducts = [
  {
    id: 1,
    name: "Derby Velvet 3 Seater Sofa In Carbon Grey Colour",
    price: "₹22,999",
    image:"https://ii1.pepperfry.com/media/catalog/product/d/e/800x400/derby-velvet-3-seater-sofa-in-carbon-grey-colour-derby-velvet-3-seater-sofa-in-carbon-grey-colour-7etg44.jpg",
  },
  {
    id: 2,
    name: "Andras Chenille Fabric 3 seater sofa In Navy Blue Colour",
    price: "₹35,499",
    image: "https://ii1.pepperfry.com/media/catalog/product/f/i/800x400/fidel-velvet-3-seater-sofa-in-wine-red-colour-fidel-velvet-3-seater-sofa-in-wine-red-colour-fwtn7d.jpg",
  },
  {
    id: 3,
    name: "Serena Chenille Fabric # seater Sofa In sandy Brown Colour",
    price: "₹28,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/s/e/800x400/serena-fabric-3-seater-sofa-in-sandy-brown-colour-serena-fabric-3-seater-sofa-in-sandy-brown-colour-3sif3y.jpg",
  },
  {
    id: 4,
    name: "Astonishing 3 seater Sofa In Dark Brown Color",
    price: "₹40,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/a/s/800x400/astonishing-3-seater-sofa-in-dark-brown-colour-astonishing-3-seater-sofa-in-dark-brown-colour-sqw5b8.jpg ",
  },
  { 
   id: 5,
    name: " indigo fabric 3 seater Sofa",
    price: "₹40,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/i/n/494x544/indigo-fabric-3-seater-sofa-in-royal-grey-colour-indigo-fabric-3-seater-sofa-in-royal-grey-colour-cjtfoa.jpg"

  },
   { 
   id: 6,
    name: " Bingo Fabric 3 Seater Sofa",
    price: "₹23,999",
    image: " https://ii1.pepperfry.com/media/catalog/product/f/i/800x400/fidel-velvet-3-seater-sofa-in-fossil-grey-colour-fidel-velvet-3-seater-sofa-in-fossil-grey-colour-c7yqmt.jpg "

  },
   { 
   id: 7,
    name: "Sepang 3 Seater Sofa ",
    price: "₹21,800",
    image: "https://ii1.pepperfry.com/media/catalog/product/s/e/494x544/sepang-wooden-3-seater-sofa-in-brown-sepang-wooden-3-seater-sofa-in-brown-dxvlut.jpg"

  },
   { 
   id: 8,
    name: "Astonishing 3 seater Sofa In Dark Brown Color",
    price: "₹22,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/j/e/494x544/jessy-fabric-3-seater-sofa-in-charcoal-grey-color-jessy-fabric-3-seater-sofa-in-charcoal-grey-color-vc3wa8.jpg"

  },
   { 
   id: 9,
    name: "Clarkville Velvet 2 seater Sofa",
    price: "₹28,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/c/l/800x400/clarksville-2-seater-sofa-in-teal-green-colour--by-woodsworth-clarksville-2-seater-sofa-in-teal-gree-zm0ruh.jpg"

  },

  { 
   id: 10,
    name: "Andres Chenille Fabric 1 Seater Sofa",
    price: "₹28,999",
    image: "https://ii1.pepperfry.com/media/catalog/product/a/n/494x544/andres-fabric-1-seater-sofa-in-garnet-red-colour-andres-fabric-1-seater-sofa-in-garnet-red-colour-bh1xyd.jpg"

  },
];
const SofaProductPage = () => {
  return (
    <div className="sofa-page">
      <h2 className="page-title">Sofa Collection</h2>

      <div className="sofa-grid">
        {sofaProducts.map((sofa) => (
          <div className="sofa-card" key={sofa.id}>
            <img src={sofa.image} alt={sofa.name} />
            <h4>{sofa.name}</h4>
            <p className="price">{sofa.price}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SofaProductPage;
