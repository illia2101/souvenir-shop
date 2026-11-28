import { Link, useLocation, Navigate } from "react-router-dom";
import { useMemo } from "react";
import "./OrderSuccess.scss";

function OrderSuccess() {
  const location = useLocation();

  const order = useMemo(() => {
    const orderId = location.state?.orderId;

    if (!orderId) return null;

    try {
      const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

      return savedOrders.find((item) => item.id === orderId) || null;
    } catch {
      return null;
    }
  }, [location.state]);

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="order-success">
      <div className="order-success__container">
        <div className="order-success__icon">✓</div>

        <h1>Thank You for Your Order!</h1>

        <p className="order-success__message">
          Your order has been placed successfully. We appreciate your purchase!
        </p>

        <div className="order-success__details">
          <h2>Order Information</h2>

          <div className="order-success__row">
            <span>Order number</span>
            <strong>#{order.id}</strong>
          </div>

          <div className="order-success__row">
            <span>Customer</span>
            <strong>
              {order.customer.firstName} {order.customer.lastName}
            </strong>
          </div>

          <div className="order-success__row">
            <span>Email</span>
            <strong>{order.customer.email}</strong>
          </div>

          <div className="order-success__row">
            <span>Delivery city</span>
            <strong>{order.customer.city}</strong>
          </div>

          <div className="order-success__row">
            <span>Status</span>
            <strong>{order.status}</strong>
          </div>

          <div className="order-success__total">
            <span>Total paid</span>
            <strong>{order.total} UAH</strong>
          </div>
        </div>

        <div className="order-success__actions">
          <Link to="/catalog">Continue Shopping</Link>

          <Link to="/account">My Account</Link>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
