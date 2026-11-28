import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.scss";
import { useAuth } from "../../../../context/useAuth";

function Header() {
  const { isAuthenticated, signOut } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
      <div className="header__container">
        <Link to="/" className="header__logo">
          SOUVENIR.
        </Link>

        <nav className="header__nav">
          <ul className="header__menu">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li className="header__menu-item">
              <Link to="/catalog">
                <span>Catalog</span>
                <span className="header__arrow">▾</span>
              </Link>

              <ul className="header__dropdown">
                <li>
                  <Link to="/catalog">All products</Link>
                </li>
                <li>
                  <Link to="/catalog?category=magnets">Magnets</Link>
                </li>
                <li>
                  <Link to="/catalog?category=ceramics">Ceramics</Link>
                </li>
                <li>
                  <Link to="/catalog?category=embroidery">Embroidery</Link>
                </li>
                <li>
                  <Link to="/catalog?category=wooden">Wooden products</Link>
                </li>
                <li>
                  <Link to="/catalog?category=gifts">Gift sets</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/about">About us</Link>
            </li>
            <li>
              <Link to="/contacts">Contacts</Link>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <Link to="/catalog" aria-label="Search">
            <span>⌕</span>
          </Link>

          <Link to="/favorites" aria-label="Favorites">
            <span>♡</span>
          </Link>

          <Link to="/cart" aria-label="Shopping cart" className="header__icon">
            <span>🛒</span>
          </Link>

          {isAuthenticated ? (
            <div className="header__account">
              <Link to="/account" aria-label="My account">
                <img
                  src="/images/avatar.jpg"
                  alt="Profile"
                  className="header__avatar"
                />
              </Link>

              <button onClick={signOut}>Logout</button>
            </div>
          ) : (
            <Link to="/login" aria-label="Personal account">
              <img
                src="/images/avatar.jpg"
                alt="Profile"
                className="header__avatar"
              />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
