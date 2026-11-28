import { Link } from "react-router-dom";
import "./ProductCard.scss";
import { useFavorites } from "../../../../context/useFavorites";
import { useCart } from "../../../../context/useCart";

function ProductCard({ product }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(product.id);
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={product.image} alt={product.title} />

        <button
          className={`product-card__favorite ${favorite ? "active" : ""}`}
          onClick={() => toggleFavorite(product)}
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {favorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-card__content">
        <span className="product-card__category">{product.category}</span>

        <Link to={`/product/${product.id}`} className="product-card__title">
          {product.title}
        </Link>

        <div className="product-card__bottom">
          <span className="product-card__price">{product.price} ₴</span>

          <button
            className="product-card__cart"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
