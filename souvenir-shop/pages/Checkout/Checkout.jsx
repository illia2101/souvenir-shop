import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/useCart";
import "./Checkout.scss";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const isEmpty = Object.values(formData).some((value) => !value.trim());

    if (isEmpty) {
      setError("Please fill in all fields");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty");
      return;
    }

    const order = {
      id: Date.now(),
      customer: formData,
      items: cartItems,
      total: totalPrice,
      date: new Date().toISOString(),
      status: "Pending",
    };

    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    localStorage.setItem("orders", JSON.stringify([...savedOrders, order]));

    clearCart();

    navigate("/order-success", {
      state: { orderId: order.id },
    });
  }

  if (cartItems.length === 0) {
    return (
      <section className="checkout">
        <h1>Your cart is empty</h1>
        <Link to="/catalog">Return to catalog</Link>
      </section>
    );
  }

  return (
    <section className="checkout">
      <div className="checkout__container">
        <h1>Checkout</h1>

        <div className="checkout__content">
          <form onSubmit={handleSubmit}>
            <h2>Delivery information</h2>

            <div className="checkout__grid">
              <label>
                First name
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </label>

              <label>
                Last name
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>

              <label>
                Phone
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </label>

              <label>
                City
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </label>

              <label>
                Delivery address
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </label>
            </div>

            {error && <p className="checkout__error">{error}</p>}

            <button type="submit">Place order</button>
          </form>

          <aside className="checkout__summary">
            <h2>Your order</h2>

            {cartItems.map((item) => (
              <div className="checkout__item" key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>{item.price * item.quantity} UAH</strong>
              </div>
            ))}

            <div className="checkout__total">
              <span>Total</span>
              <strong>{totalPrice} UAH</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
