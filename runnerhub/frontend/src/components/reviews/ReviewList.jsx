function ReviewList({ reviews }) {
  if (!reviews.length) {
    return (
      <p style={{ color: "var(--color-muted)" }}>
        Esta zapatilla todavía no tiene reseñas.
      </p>
    );
  }

  return (
    <div style={{ display: "grid", gap: "16px" }}>
      {reviews.map((review) => (
        <article
          key={review._id}
          style={{
            background: "white",
            border: "1px solid var(--color-border)",
            borderRadius: "16px",
            padding: "20px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "start",
              gap: "12px",
              marginBottom: "12px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h3 style={{ marginBottom: "4px" }}>
                {review.user?.name || "Usuario"}
              </h3>
              <p style={{ color: "var(--color-muted)", fontSize: "0.95rem" }}>
                {review.user?.email}
              </p>
            </div>

            <div
              style={{
                background: "#fef3c7",
                color: "#92400e",
                padding: "6px 10px",
                borderRadius: "999px",
                fontWeight: 700,
              }}
            >
              {review.rating}/5
            </div>
          </div>

          <p style={{ lineHeight: 1.6 }}>{review.comment}</p>
        </article>
      ))}
    </div>
  );
}

export default ReviewList;