import "./ProductSearch.scss";

function ProductSearch({ searchQuery, onSearchChange }) {
  return (
    <div className="product-search">
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default ProductSearch;
