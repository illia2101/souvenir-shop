import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Account.scss";

function Account() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  let orders = [];

  try {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    if (Array.isArray(savedOrders)) {
      orders = savedOrders
        .filter((order) => order.customer?.email === user?.email)
        .reverse();
    }
  } catch (error) {
    console.error("Could not load orders:", error);
  }

  function handleLogout() {
    signOut();
    navigate("/login");
  }

  return (
    <section className="account">
      <div className="account__container">
        <h1>My Account</h1>

        <p className="account__subtitle">
          Manage your personal information and shopping activity.
        </p>

        <div className="account__content">
          <div className="account__profile">
            <div className="account__avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>

            <h2>{user?.username}</h2>
            <p>{user?.email}</p>
          </div>

          <div className="account__details">
            <h2>Personal Information</h2>

            <div className="account__field">
              <span>Username</span>
              <strong>{user?.username}</strong>
            </div>

            <div className="account__field">
              <span>Email</span>
              <strong>{user?.email}</strong>
            </div>
          </div>

          <div className="account__links">
            <Link to="/cart">My Cart</Link>
            <Link to="/favorites">My Favorites</Link>
            <Link to="/catalog">Continue Shopping</Link>
          </div>

          <div className="account__orders">
            <h2>Order History</h2>

            {orders.length === 0 ? (
              <div className="account__empty">
                <p>You haven't placed any orders yet.</p>
                <Link to="/catalog">Start shopping</Link>
              </div>
            ) : (
              orders.map((order) => (
                <div className="account__order" key={order.id}>
                  <div className="account__order-header">
                    <strong>Order #{order.id}</strong>
                    <span>{order.status}</span>
                  </div>

                  <p>Date: {new Date(order.date).toLocaleDateString()}</p>

                  <div className="account__order-products">
                    {order.items?.map((item) => (
                      <p key={item.id}>
                        {item.title} × {item.quantity}
                      </p>
                    ))}
                  </div>

                  <div className="account__order-total">
                    Total: {order.total} UAH
                  </div>
                </div>
              ))
            )}
          </div>

          <button className="account__logout" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>
    </section>
  );
}

export default Account;
