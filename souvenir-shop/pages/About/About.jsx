import { Link } from "react-router-dom";
import "./About.scss";

function About() {
  return (
    <main className="about">
      <section className="about__hero">
        <div className="about__container">
          <span>OUR STORY</span>
          <h1>About Souvenir</h1>
          <p>
            We believe that every souvenir tells a story. Our mission is to
            share the beauty of Ukrainian culture through handmade products and
            traditions.
          </p>
        </div>
      </section>

      <section className="about__content">
        <div className="about__container about__grid">
          <div>
            <span>MADE WITH LOVE</span>
            <h2>Inspired by Ukrainian traditions</h2>
            <p>
              Ukraine has a rich cultural heritage, full of beautiful crafts,
              patterns and traditions. We bring these elements together in a
              collection of unique souvenirs.
            </p>
            <p>
              From traditional embroidery to handmade ceramics, every product
              represents creativity, culture and attention to detail.
            </p>
            <Link to="/catalog">Explore our collection</Link>
          </div>

          <img
            src="/images/about.webp"
            alt="Ukrainian handmade crafts"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="about__values">
        <div className="about__container">
          <h2>What makes us special</h2>

          <div className="about__values-grid">
            <article>
              <h3>Ukrainian Heritage</h3>
              <p>We celebrate Ukrainian culture and traditions.</p>
            </article>

            <article>
              <h3>Handmade Beauty</h3>
              <p>We appreciate unique crafts and creativity.</p>
            </article>

            <article>
              <h3>Meaningful Gifts</h3>
              <p>Every souvenir can become a special memory.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about__gallery">
        <div className="about__container">
          <div className="about__gallery-header">
            <span>OUR COLLECTION</span>
            <h2>Ukrainian Craft Gallery</h2>
            <p>Explore the beauty of Ukrainian handmade souvenirs.</p>
          </div>

          <div className="about__gallery-grid">
            <img
              src="/images/products/mug.jpg"
              alt="Ukrainian ceramic mug"
              loading="lazy"
            />

            <img
              src="/images/products/kyiv ma.jpg"
              alt="Kyiv souvenir magnet"
              loading="lazy"
            />

            <img
              src="/images/products/karpaty mag.jpg"
              alt="Carpathian Mountains magnet"
              loading="lazy"
            />

            <img
              src="/images/products/symka emb.jpg"
              alt="Embroidered Ukrainian tote bag"
              loading="lazy"
            />

            <img
              src="/images/products/vase ceram.jpg"
              alt="Decorative ceramic vase"
              loading="lazy"
            />

            <img
              src="/images/products/figure.jpg"
              alt="Handmade wooden figurine"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
