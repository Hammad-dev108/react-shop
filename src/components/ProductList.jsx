import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onResetFilters }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Try adjusting your search query or switching categories.</p>
        <button className="btn-outline" onClick={onResetFilters}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}
