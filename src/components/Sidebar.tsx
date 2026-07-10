// src/components/Sidebar.tsx
export default function Sidebar() {
  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Categories */}
      <div>
        <h3>Categories</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <label><input type="checkbox" defaultChecked /> All Products (124)</label>
          <label><input type="checkbox" /> Outerwear (42)</label>
          <label><input type="checkbox" /> Footwear (18)</label>
          <label><input type="checkbox" /> Accessories (64)</label>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3>Price Range</h3>
        <span>0 kr - 1800 kr</span><br />
        <input type="range" min="0" max="1800" defaultValue="900" />
      </div>

      {/* Availability */}
      <div>
        <h3>Availability</h3>
        <div style={{ display: 'flex', gap: '15px' }}>
          <label><input type="checkbox" /> In Stock</label>
          <label><input type="checkbox" /> On Sale</label>
        </div>
      </div>

      {/* Summer Sale Promo */}
      <div>
        <h3>Summer Sale</h3>
        <p>Get up to 50% off on all summer collections. Limited time offer!</p>
        <button type="button">Shop Now</button>
      </div>

    </aside>
  );
}