const { useState } = React;

function App() {
  const products = [
    { id: 1, name: "Gaming Laptop", price: 75000, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=150&fit=crop", description: "High-performance laptop for gaming and work." },
    { id: 2, name: "Wireless Headphones", price: 5000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=150&fit=crop", description: "Noise-cancelling wireless headphones." },
    { id: 3, name: "Smartphone", price: 25000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=150&fit=crop", description: "Latest smartphone with advanced features." },
    { id: 4, name: "Smart Watch", price: 15000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=150&fit=crop", description: "Fitness tracking smart watch." },
    { id: 5, name: "Bluetooth Speaker", price: 3000, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=150&fit=crop", description: "Portable Bluetooth speaker with great sound." },
    { id: 6, name: "Tablet", price: 20000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=150&fit=crop", description: "Lightweight tablet for entertainment." }
  ];

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCart, setShowCart] = useState(false);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function removeFromCart(index) {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="app">
      <Header cartCount={cart.length} onCartClick={() => setShowCart(!showCart)} onSearch={setSearchTerm} />
      <main>
        <div className="products">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </main>
      <Footer />
      {showCart && <Cart cart={cart} onRemove={removeFromCart} total={totalPrice} onClose={() => setShowCart(false)} />}
    </div>
  );
}

function Header({ cartCount, onCartClick, onSearch }) {
  return (
    <header>
      <div className="logo">ShopEase</div>
      <div className="search-bar">
        <input type="text" placeholder="Search products..." onChange={(e) => onSearch(e.target.value)} />
      </div>
      <div className="cart-icon" onClick={onCartClick}>
        🛒 Cart ({cartCount})
      </div>
    </header>
  );
}

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">₹{product.price}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
}

function Cart({ cart, onRemove, total, onClose }) {
  return (
    <div className="cart-modal">
      <div className="cart-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <button onClick={() => onRemove(index)}>Remove</button>
              </div>
            ))}
            <div className="total">Total: ₹{total}</div>
            <button className="checkout-btn">Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <p>&copy; 2023 ShopEase. All rights reserved.</p>
      <div className="footer-links">
        <a href="#">About Us</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
      </div>
    </footer>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));