import { Link } from "react-router-dom";
import "./CategoryCard.scss";

function CategoryCard({ category }) {
  return (
    <article className="category-card">
      <Link to={`/catalog?category=${category.slug}`}>
        <div className="category-card__image">
          <img
            src={category.image.replace(/\.(jpg|jpeg|png)$/i, ".webp")}
            alt={category.title}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="category-card__content">
          <h3>{category.title}</h3>
          <p>{category.description}</p>
        </div>
      </Link>
    </article>
  );
}

export default CategoryCard;
