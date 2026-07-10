// src/App.tsx
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { productsData } from './data/products';

export default function App() {
  return (
    <div>
      <Header />
      
      <Sidebar />

      <main>
        <h2>Recommended for you</h2>
        
        <div>
          <label>Sort by:</label>
          <select>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Best Selling</option>
          </select>
        </div>

        {/* Lista med alla produktkort */}
        <div>
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>

        {/* Pagineringsknappar längst ner under produkterna */}
        <div>
          <button type="button">«</button>
          <button type="button">1</button>
          <button type="button">2</button>
          <button type="button">3</button>
          <button type="button">»</button>
        </div>
      </main>

      <Footer />
    </div>
  );
}