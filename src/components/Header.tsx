// src/components/Header.tsx
export default function Header() {
  return (
    <header>
      <div>
        <div>
          <span>🌐</span>
          <strong>LITE.SHOP</strong>
        </div>
        
        <nav>
          <a href="#">New Arrival</a> {' '}
          <a href="#">Men</a> {' '}
          <a href="#">Women</a> {' '}
          <a href="#">Sale</a>
        </nav>

        <div>
          <span>Live</span>
          <br />
          <input type="text" placeholder="Search products..." />
          <button type="button">🔍</button>
        </div>

        <div>
          <button type="button">🛍️ <span>0</span></button>
          <button type="button">👤</button>
          <button type="button">☰</button>
        </div>
      </div>
    </header>
  );
}