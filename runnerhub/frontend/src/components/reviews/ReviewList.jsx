import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

function ReviewList({ reviews, onUpdateReview, onDeleteReview }) {
  const { user } = useAuth();

  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editForm, setEditForm] = useState({
    rating: 5,
    comment: "",
  });

  if (!reviews.length) {
    return (
      <p style={{ color: "var(--color-muted)" }}>
        Esta zapatilla todavía no tiene reseñas.
      </p>
    );
  }

  const handleStartEdit = (review) => {
    setEditingReviewId(review._id);
    setEditForm({
      rating: review.rating,
      comment: review.comment,
    });
  };

  const handleCancelEdit = () => {
    setEditingReviewId(null);
    setEditForm({
      rating: 5,
      comment: "",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value,
    }));
  };

  const handleSubmitEdit = async (reviewId) => {
    await onUpdateReview(reviewId, editForm);
    handleCancelEdit();
  };

  return (
    <div style={{ display: "grid", gap: "16px" }}>
      {reviews.map((review) => {
        const isOwner = user && review.user?._id === user._id;
        const isEditing = editingReviewId === review._id;

        return (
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
                {isEditing ? editForm.rating : review.rating}/5
              </div>
            </div>

            {isEditing ? (
              <div style={{ display: "grid", gap: "12px" }}>
                <select
                  name="rating"
                  value={editForm.rating}
                  onChange={handleChange}
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <option value={5}>5</option>
                  <option value={4}>4</option>
                  <option value={3}>3</option>
                  <option value={2}>2</option>
                  <option value={1}>1</option>
                </select>

                <textarea
                  name="comment"
                  rows="4"
                  value={editForm.comment}
                  onChange={handleChange}
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid var(--color-border)",
                    resize: "vertical",
                  }}
                />

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => handleSubmitEdit(review._id)}
                    className="primary-btn"
                  >
                    Guardar cambios
                  </button>

                  <button
                    onClick={handleCancelEdit}
                    className="secondary-btn"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <p style={{ lineHeight: 1.6 }}>{review.comment}</p>
            )}

            {isOwner && !isEditing && (
              <div
                style={{
                  marginTop: "16px",
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => handleStartEdit(review)}
                  style={{
                    border: "none",
                    background: "#dbeafe",
                    color: "#1d4ed8",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Editar
                </button>

                <button
                  onClick={() => onDeleteReview(review._id)}
                  style={{
                    border: "none",
                    background: "#fee2e2",
                    color: "#b91c1c",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Borrar
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default ReviewList;