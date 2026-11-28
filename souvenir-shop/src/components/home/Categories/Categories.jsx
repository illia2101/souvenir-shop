import "./Categories.scss";
import CategoryCard from "./CategoryCard";

function Categories() {
  const categories = [
    {
      id: 1,
      title: "Magnets",
      description: "Small souvenirs with big meaning",
      image: "/images/products/magnets.jpg",
      slug: "magnets",
    },
    {
      id: 2,
      title: "Ceramics",
      description: "Handmade Ukrainian pottery",
      image: "/images/products/ceramics.jpg",
      slug: "ceramics",
    },
    {
      id: 3,
      title: "Embroidery",
      description: "Traditional Ukrainian embroidery",
      image: "/images/products/embroidery.jpg",
      slug: "embroidery",
    },
    {
      id: 4,
      title: "Wooden crafts",
      description: "Unique handmade wooden items",
      image: "/images/products/wooden.jpg",
      slug: "wooden",
    },
    {
      id: 5,
      title: "Gift sets",
      description: "Special gifts for special moments",
      image: "/images/products/gifts.jpg",
      slug: "gifts",
    },
  ];

  return (
    <section className="categories">
      <div className="categories__container">
        <div className="categories__header">
          <span>OUR COLLECTION</span>
          <h2>Explore our categories</h2>
          <p>Discover unique Ukrainian crafts and gifts.</p>
        </div>

        <div className="categories__grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
