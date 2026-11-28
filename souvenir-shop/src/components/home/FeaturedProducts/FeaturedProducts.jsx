import ProductCard from "../../products/ProductCard/ProductCard";
import "./FeaturedProducts.scss";
import products from "../../../../data/products";
import { Link } from "react-router-dom";

function FeaturedProducts() {
  const featuredIds = [1, 2, 3, 4];

  const featuredProducts = featuredIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section className="featured-products">
      <div className="featured-products__container">
        <div className="featured-products__header">
          <span>OUR SELECTION</span>
          <h2>Featured Products</h2>
          <p>Discover our most loved Ukrainian souvenirs.</p>
        </div>

        <div className="featured-products__grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="featured-products__footer">
          <Link to="/catalog" className="featured-products__view-all">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
