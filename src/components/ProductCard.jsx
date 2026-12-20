export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="card">
      <div className="card-img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="card-tag">{product.category}</span>
      </div>

      <div className="card-body">
        <div className="card-header">
          <h3>{product.name}</h3>
          <span className="rating">★ {product.rating}</span>
        </div>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <button className="btn-primary" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
