import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Login.scss";

function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    const result = signIn(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(location.state?.from?.pathname || "/", {
      replace: true,
    });
  }

  return (
    <section className="login">
      <div className="login__container">
        <div className="login__content">
          <h1>Welcome Back</h1>
          <p>Sign in to continue shopping with us.</p>

          <form onSubmit={handleSubmit}>
            <div className="login__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="login__field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
              />
            </div>

            {error && <p className="login__error">{error}</p>}

            <button type="submit">Sign In</button>
          </form>

          <p className="login__register">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
