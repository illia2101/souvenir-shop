import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductList from "../../src/components/products/ProductList/ProductList";
import ProductSearch from "../../src/components/products/ProductSearch/ProductSearch";
import ProductFilters from "../../src/components/products/ProductFilters/ProductFilters";
import Pagination from "../../src/components/products/Pagination/Pagination";

import products from "../../data/products";
import "./Catalog.scss";

const categoryMap = {
  magnets: "Magnets",
  ceramics: "Ceramics",
  embroidery: "Embroidery",
  wooden: "Wooden crafts",
  gifts: "Gift sets",
};

const categorySlugs = {
  Magnets: "magnets",
  Ceramics: "ceramics",
  Embroidery: "embroidery",
  "Wooden crafts": "wooden",
  "Gift sets": "gifts",
};

function Catalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = categoryMap[searchParams.get("category")] || "All";

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) =>
    a.title.localeCompare(b.title, "en"),
  );

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  function handleCategoryChange(value) {
    if (value === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categorySlugs[value] });
    }

    setCurrentPage(1);
  }

  function handleReset() {
    setSearchParams({});
    setSearchQuery("");
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  }

  return (
    <section className="catalog">
      <div className="catalog__container">
        <div className="catalog__header">
          <span>OUR COLLECTION</span>

          <h1>
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h1>

          <p>
            {selectedCategory === "All"
              ? "Explore our collection of unique Ukrainian souvenirs."
              : `Explore our ${selectedCategory.toLowerCase()} collection.`}
          </p>
        </div>

        <ProductSearch
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
        />

        <ProductFilters
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          minPrice={minPrice}
          onMinPriceChange={(value) => {
            setMinPrice(value);
            setCurrentPage(1);
          }}
          maxPrice={maxPrice}
          onMaxPriceChange={(value) => {
            setMaxPrice(value);
            setCurrentPage(1);
          }}
          onReset={handleReset}
        />

        <ProductList products={currentProducts} />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}

export default Catalog;
