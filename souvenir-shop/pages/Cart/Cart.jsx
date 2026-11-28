import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";
import "./Cart.scss";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <section className="cart">
        <div className="cart__empty">
          <h1>Your cart is empty</h1>
          <p>You haven't added any products yet.</p>

          <Link to="/catalog" className="cart__continue">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart">
      <div className="cart__container">
        <h1 className="cart__title">Shopping Cart</h1>

        <div className="cart__content">
          <div className="cart__items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  className="cart-item__image"
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-item__info">
                  <h2>{item.title}</h2>
                  <p>{item.price} UAH</p>

                  <div className="cart-item__quantity">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item__actions">
                  <strong>{item.price * item.quantity} UAH</strong>

                  <button
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary__row">
              <span>Products ({totalItems})</span>
              <span>{totalPrice} UAH</span>
            </div>

            <div className="cart-summary__total">
              <span>Total</span>
              <strong>{totalPrice} UAH</strong>
            </div>

            <div className="cart-summary__actions">
              <button
                className="cart-summary__checkout"
                onClick={() => navigate("/checkout")}
              >
                Proceed to checkout
              </button>

              <Link to="/catalog" className="cart-summary__continue">
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Cart;
