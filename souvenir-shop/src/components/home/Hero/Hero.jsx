import { useEffect, useState } from "react";
import "./Hero.scss";

const slides = [
  {
    image: "/images/banners/banner-1.webp",
    title: "Ukrainian Souvenirs",
    subtitle: "Discover the beauty of Ukrainian traditions.",
  },
  {
    image: "/images/banners/banner-2.webp",
    title: "Handmade Ceramics",
    subtitle: "Unique handmade products for your home.",
  },
  {
    image: "/images/banners/banner-3.webp",
    title: "Folk Art & Decor",
    subtitle: "Bring Ukrainian culture into your everyday life.",
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="hero-slider">
      <img
        key={slide.image}
        className="hero-slider__image"
        src={slide.image}
        alt={slide.title}
      />

      <div className="hero-slider__overlay">
        <div className="hero-slider__content">
          <h1>{slide.title}</h1>
          <p>{slide.subtitle}</p>
          <a href="/catalog" className="hero-slider__button">
            Explore Collection
          </a>
        </div>
      </div>

      <button
        className="hero-slider__arrow hero-slider__arrow--prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#10094;
      </button>

      <button
        className="hero-slider__arrow hero-slider__arrow--next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;
      </button>

      <div className="hero-slider__dots">
        {slides.map((item, index) => (
          <button
            key={item.image}
            className={`hero-slider__dot ${
              currentSlide === index ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
