function ShoeFilters({
  filters,
  brands,
  onChange,
  onReset,
}) {
  return (
    <section
      style={{
        background: "white",
        border: "1px solid var(--color-border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-sm)",
        marginBottom: "24px",
      }}
    >
      <h2 style={{ marginBottom: "16px", fontSize: "1.1rem" }}>Filtros</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
        }}
      >
        <div>
          <label
            htmlFor="brand"
            style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
          >
            Marca
          </label>
          <select
            id="brand"
            name="brand"
            value={filters.brand}
            onChange={onChange}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              background: "white",
            }}
          >
            <option value="">Todas</option>
            {brands.map((brand) => (
              <option key={brand._id} value={brand._id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="discipline"
            style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
          >
            Disciplina
          </label>
          <select
            id="discipline"
            name="discipline"
            value={filters.discipline}
            onChange={onChange}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              background: "white",
            }}
          >
            <option value="">Todas</option>
            <option value="Maratón">Maratón</option>
            <option value="Media maratón">Media maratón</option>
            <option value="10K">10K</option>
            <option value="5K">5K</option>
            <option value="Trail">Trail</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="terrain"
            style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
          >
            Terreno
          </label>
          <select
            id="terrain"
            name="terrain"
            value={filters.terrain}
            onChange={onChange}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              background: "white",
            }}
          >
            <option value="">Todos</option>
            <option value="Asfalto">Asfalto</option>
            <option value="Trail">Trail</option>
            <option value="Mixto">Mixto</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="useType"
            style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
          >
            Uso
          </label>
          <select
            id="useType"
            name="useType"
            value={filters.useType}
            onChange={onChange}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              background: "white",
            }}
          >
            <option value="">Todos</option>
            <option value="Entrenamiento">Entrenamiento</option>
            <option value="Competición">Competición</option>
            <option value="Mixtas">Mixtas</option>
            <option value="Trail">Trail</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: "16px" }}>
        <button
          type="button"
          onClick={onReset}
          style={{
            border: "1px solid var(--color-border)",
            background: "white",
            padding: "10px 14px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}

export default ShoeFilters;