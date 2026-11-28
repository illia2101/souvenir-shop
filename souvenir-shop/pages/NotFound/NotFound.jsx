import { Link } from "react-router-dom";
import "./NotFound.scss";

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__content">
        <span className="not-found__code">404</span>

        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className="not-found__button">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
