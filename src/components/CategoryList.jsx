function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  const selected = categories.find(
    (category) => category.name === selectedCategory,
  );

  const totalPercent = categories.reduce(
    (total, category) => total + category.percent,
    0,
  );

  let currentPercent = 0;

  const gradient = categories
    .map((category) => {
      const start = currentPercent;
      currentPercent += category.percent;

      return `${category.color} ${start}% ${currentPercent}%`;
    })
    .join(", ");

  return (
    <section className="category-section">
      <div className="section-heading">
        <h3>Ringkasan Bulan Ini</h3>
        <button className="detail-button">Lihat Detail &gt;</button>
      </div>

      <div className="category-content">
        <div
          className="donut-chart"
          style={{
            background: `conic-gradient(${gradient})`,
          }}
          role="img"
          aria-label="Diagram persentase pengeluaran berdasarkan kategori"
        >
          <div className="donut-center">
            {selected && (
              <>
                <strong>{selected.percent}%</strong>
                <span>{selected.name}</span>
              </>
            )}
          </div>
        </div>

        <div className="category-legend">
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`legend-item ${
                selectedCategory === category.name ? "active" : ""
              }`}
              onClick={() =>
                onSelectCategory(
                  selectedCategory === category.name ? null : category.name,
                )
              }
              aria-pressed={selectedCategory === category.name}
            >
              <span
                className="legend-dot"
                style={{ backgroundColor: category.color }}
              />
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryList;
