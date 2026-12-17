

import ProductCard from "../components/ProductCard";

function Products({ products, onAddToCart }) {
  return (
    <section className="products-section page-section">

      <div className="section-heading">
        <h1>Our Products</h1>
      </div>

      <p>
        Explore our collection and find your favorite products.
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

    </section>
  );
}

export default Products;
