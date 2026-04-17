import { Link } from "react-router-dom";

function ShoeCard({ shoe }) {
  return (
    <article
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-sm)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
    style={{
    height: "220px",
    background: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
  }}
  >
    <img
    src={shoe.image || "/placeholder-shoe.png"}
    alt={shoe.model}
    onError={(event) => {
      event.target.onerror = null;
      event.target.src = "/placeholder-shoe.png";
    }}
    style={{ maxHeight: "100%", objectFit: "contain" }}
    />
  </div>

      <div
        style={{
          padding: "20px",
          display: "grid",
          gap: "10px",
          flex: 1,
        }}
      >
        <div>
          <p
            style={{
              fontSize: "0.9rem",
              color: "var(--color-muted)",
              marginBottom: "4px",
            }}
          >
            {shoe.brand?.name || "Marca desconocida"}
          </p>

          <h3 style={{ fontSize: "1.2rem" }}>{shoe.model}</h3>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <span
            style={{
              background: "#dbeafe",
              color: "#1d4ed8",
              padding: "6px 10px",
              borderRadius: "999px",
              fontSize: "0.85rem",
            }}
          >
            {shoe.discipline}
          </span>

          <span
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "6px 10px",
              borderRadius: "999px",
              fontSize: "0.85rem",
            }}
          >
            {shoe.terrain}
          </span>

          <span
            style={{
              background: "#fef3c7",
              color: "#92400e",
              padding: "6px 10px",
              borderRadius: "999px",
              fontSize: "0.85rem",
            }}
>
            {shoe.useType}
          </span>
        </div>

        <p style={{ color: "var(--color-text)", lineHeight: 1.5 }}>
          {shoe.description?.length > 110
            ? `${shoe.description.slice(0, 110)}...`
            : shoe.description}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            fontSize: "0.9rem",
          }}
        >
          <div>
            <p style={{ color: "var(--color-muted)" }}>Precio</p>
            <strong>{shoe.price} €</strong>
          </div>

          <div>
            <p style={{ color: "var(--color-muted)" }}>Peso</p>
            <strong>{shoe.weight} g</strong>
          </div>

          <div>
            <p style={{ color: "var(--color-muted)" }}>Drop</p>
            <strong>{shoe.drop} mm</strong>
          </div>
        </div>

        <div style={{ marginTop: "auto" }}>
          <Link
            to={`/shoes/${shoe._id}`}
            style={{
              display: "inline-block",
              background: "var(--color-primary)",
              color: "white",
              padding: "12px 16px",
              borderRadius: "10px",
              fontWeight: 600,
            }}
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ShoeCard;