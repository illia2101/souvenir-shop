import ProductCard from "../ProductCard/ProductCard";
import "./ProductList.scss";

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="product-list__empty">No products found.</p>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
