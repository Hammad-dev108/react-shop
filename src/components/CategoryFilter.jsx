export default function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  return (
    <div className="categories">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-chip ${activeCategory === category ? "active" : ""}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
