import "./ProductFilters.scss";

function ProductFilters({
  selectedCategory,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  onReset,
}) {
  const categories = [
    "All",
    "Ceramics",
    "Magnets",
    "Embroidery",
    "Wooden crafts",
  ];

  return (
    <div className="product-filters">
      <div className="product-filters__group">
        <h3>Categories</h3>

        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="product-filters__group">
        <h3>Price range</h3>

        <div className="product-filters__prices">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={minPrice}
            onChange={(event) => onMinPriceChange(event.target.value)}
          />

          <span>—</span>

          <input
            type="number"
            placeholder="Max"
            min="0"
            value={maxPrice}
            onChange={(event) => onMaxPriceChange(event.target.value)}
          />
        </div>
      </div>

      <button
        className="product-filters__reset"
        type="button"
        onClick={onReset}
      >
        Reset filters
      </button>
    </div>
  );
}

export default ProductFilters;
