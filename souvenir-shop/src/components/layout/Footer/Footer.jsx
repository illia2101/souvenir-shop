import { Link } from "react-router-dom";
import "./Footer.scss";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              Souvenir Shop
            </Link>

            <p>
              Discover the beauty of Ukrainian culture through unique handmade
              souvenirs.
            </p>
          </div>

          <div className="footer__column">
            <h3>Explore</h3>

            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/catalog">Catalog</Link>
              </li>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/contacts">Contacts</Link>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h3>Customer service</h3>

            <ul>
              <li>
                <Link to="/delivery">Delivery</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h3>Contact us</h3>

            <ul>
              <li>Ukraine</li>
              <li>hello@souvenirshop.com</li>
              <li>Mon - Fri: 9:00 - 18:00</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {currentYear} Souvenir Shop. All rights reserved.</p>

          <p>Made with love in Ukraine ♥</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
