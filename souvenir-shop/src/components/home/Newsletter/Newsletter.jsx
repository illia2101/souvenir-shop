import { useState } from "react";
import "./Newsletter.scss";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  }

  return (
    <section className="newsletter">
      <div className="newsletter__container">
        <span className="newsletter__label">STAY CONNECTED</span>

        <h2>Stay inspired.</h2>

        <p>
          Subscribe to our newsletter and discover new Ukrainian crafts, special
          offers and stories.
        </p>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button type="submit">Subscribe</button>
        </form>

        {message && <p className="newsletter__message">{message}</p>}
      </div>
    </section>
  );
}

export default Newsletter;
