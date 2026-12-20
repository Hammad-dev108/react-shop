export default function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="logo">
          React<span>Shop</span>
        </a>

        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button className="cart-btn" onClick={onOpenCart}>
          Cart <span className="badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
