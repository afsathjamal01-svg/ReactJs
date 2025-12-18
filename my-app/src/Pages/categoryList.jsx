import "../Styles/CategoryList.css";

export default function CategoryList({ close }) {
  return (
    <div className="category-overlay">
      {/* Header */}
      <div className="category-header">
        <i className="bi bi-arrow-left" onClick={close}></i>
        <span>Categories</span>
      </div>

      {/* List */}
      <div className="category-item">Furniture
        
      </div>
      <div className="category-item">Sofas & Seating</div>
      <div className="category-item">Mattresses</div>
      <div className="category-item">Home Decor</div>
      <div className="category-item">Furnishings</div>
      <div className="category-item">Lighting</div>
      <div className="category-item">Kitchen & Dining</div>
    </div>
  );
}
  