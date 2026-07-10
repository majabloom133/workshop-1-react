// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer>
      <h3>Join the LITE.CLUB</h3>
      <p>Subscribe to our newsletter and get 15% off your first order. Be the first to know about new arrivals and exclusive sales.</p>
      <input type="email" placeholder="Enter your email" />
      <button type="button">SUBSCRIBE</button>
      <p>By subscribing, you agree to our Privacy Policy and Terms of Service.</p>

      <hr />

      <div>
        <strong>🌐 LITE.SHOP</strong>
        <p>Modern e-commerce experience built for speed and elegance. Discover the latest trends in outerwear, footwear and accessories.</p>
        <p>𝕏 📷</p>
      </div>

      <div>
        <h4>Shop</h4>
        <ul>
          <li><a href="#">New Arrival</a></li>
          <li><a href="#">Best Sellers</a></li>
          <li><a href="#">Men Collection</a></li>
          <li><a href="#">Women Collection</a></li>
        </ul>
      </div>

      <div>
        <h4>Support</h4>
        <ul>
          <li><a href="#">Order Status</a></li>
          <li><a href="#">Shipping Policy</a></li>
          <li><a href="#">Returns & Exchanges</a></li>
          <li><a href="#">FAQs</a></li>
        </ul>
      </div>

      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Sustainability</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>

      <hr />

      <p>© 2026 LITE.SHOP. All rights reserved.</p>
      <p><a href="#">Privacy Policy</a> <a href="#">Terms of Service</a></p>
    </footer>
  );
}