
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Home({ products, onAddToCart }) {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">
            WELCOME TO MARKETLANE
          </p>

          <h1>Find What You Love</h1>

          <p>
            Discover quality products at great prices.
            Simple shopping starts here.
          </p>

          <Link to="/products" className="primary-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="products-section">

        <div className="section-heading">
          <h2>Featured Products</h2>

          <Link to="/products">
            View All
          </Link>
        </div>

        <div className="product-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

      </section>

    </div>
  );
}

export default Home;
