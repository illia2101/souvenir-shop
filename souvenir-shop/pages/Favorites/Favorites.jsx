import { Link } from "react-router-dom";
import { useFavorites } from "../../context/useFavorites";
import ProductList from "../../src/components/products/ProductList/ProductList";
import "./Favorites.scss";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section className="favorites">
      <div className="favorites__container">
        <h1>My Favorites</h1>

        {favorites.length === 0 ? (
          <div className="favorites__empty">
            <h2>Your wishlist is empty</h2>
            <p>Save products you love to find them later.</p>
            <Link to="/catalog">Explore catalog</Link>
          </div>
        ) : (
          <ProductList products={favorites} />
        )}
      </div>
    </section>
  );
}

export default Favorites;
