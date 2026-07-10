// src/components/ProductCard.tsx
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  stockStatus: string;
  badge?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div style={{ margin: '10px 0' }}>
      <div>🖼️</div>
      
      <div>
        <button type="button">👁️</button>
        <button type="button">➕</button>
      </div>

      {product.badge && (
        <div>
          <span>{product.badge}</span>
          <button type="button">❤️</button>
        </div>
      )}

      <p>{product.category}</p>
      <p>⭐ {product.rating}</p>
      <h4>{product.name}</h4>
      <p>{product.stockStatus}</p>
      
      <p>
        {product.oldPrice && <span style={{ textDecoration: 'line-through', marginRight: '5px' }}>{product.oldPrice} kr</span>}
        <strong>{product.price} kr</strong>
      </p>
      
      <button type="button">ADD TO CART</button>
    </div>
  );
}