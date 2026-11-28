import { Link } from "react-router-dom";
import "./AboutPreview.scss";

function AboutPreview() {
  return (
    <section className="about-preview">
      <div className="about-preview__container">
        <div className="about-preview__content">
          <span className="about-preview__label">OUR STORY</span>

          <h2>
            Crafted with love,
            <br />
            inspired by Ukraine.
          </h2>

          <p>
            We believe that every souvenir tells a story. Our collection brings
            together unique Ukrainian crafts, traditions and the creativity of
            local artisans.
          </p>

          <p>
            From handmade ceramics to traditional embroidery, every piece
            carries a little part of Ukraine.
          </p>

          <Link to="/about" className="about-preview__button">
            Discover our story
            <span>→</span>
          </Link>
        </div>

        <div className="about-preview__image">
          <img
            src="/images/about.jpg"
            alt="Traditional Ukrainian handmade crafts"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
