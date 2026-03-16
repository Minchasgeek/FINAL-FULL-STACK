import { useState } from "react";

function ReviewForm({ shoeId, onSubmitReview }) {
  const [formData, setFormData] = useState({
    rating: 5,
    comment: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await onSubmitReview({
        shoe: shoeId,
        rating: formData.rating,
        comment: formData.comment,
      });

      setFormData({
        rating: 5,
        comment: "",
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "No se pudo crear la reseña"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "white",
        border: "1px solid var(--color-border)",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "var(--shadow-sm)",
        display: "grid",
        gap: "16px",
      }}
    >
      <h3>Escribe tu reseña</h3>

      <div>
        <label
          htmlFor="rating"
          style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
        >
          Puntuación
        </label>
        <select
          id="rating"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          style={{
            width: "100%",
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
      </div>

      <div>
        <label
          htmlFor="comment"
          style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
        >
          Comentario
        </label>
        <textarea
          id="comment"
          name="comment"
          rows="5"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Cuenta tu experiencia con esta zapatilla"
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid var(--color-border)",
            resize: "vertical",
          }}
        />
      </div>

      {errorMessage && (
        <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          border: "none",
          background: "var(--color-primary)",
          color: "white",
          padding: "12px",
          borderRadius: "8px",
          cursor: "pointer",
          opacity: isSubmitting ? 0.8 : 1,
        }}
      >
        {isSubmitting ? "Enviando..." : "Publicar reseña"}
      </button>
    </form>
  );
}

export default ReviewForm;