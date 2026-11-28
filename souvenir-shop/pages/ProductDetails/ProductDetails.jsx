import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../../data/products";
import { useCart } from "../../context/useCart";
import "./ProductDetails.scss";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="product-details__not-found">
        <h2>Product not found</h2>
        <Link to="/catalog">Back to catalog</Link>
      </div>
    );
  }

  return (
    <section className="product-details">
      <div className="product-details__container">
        <div className="product-details__image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details__content">
          <span className="product-details__category">{product.category}</span>

          <h1>{product.title}</h1>

          <p className="product-details__price">{product.price} ₴</p>

          <p className="product-details__description">{product.description}</p>

          <div className="product-details__quantity">
            <span>Quantity:</span>

            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="product-details__cart"
            onClick={() => addToCart(product, quantity)}
          >
            Add to Cart
          </button>

          <Link to="/catalog" className="product-details__back">
            Back to catalog
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
