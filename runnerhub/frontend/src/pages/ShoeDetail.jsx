import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getShoeById } from "../services/shoes.service";
import {
  createReview,
  deleteReview,
  getReviewsByShoeId,
  updateReview,
} from "../services/reviews.service";
import { useAuth } from "../hooks/useAuth";
import ReviewList from "../components/reviews/ReviewList";
import ReviewForm from "../components/reviews/ReviewForm";

function ShoeDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [shoe, setShoe] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadShoeData = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const [shoeData, reviewsData] = await Promise.all([
        getShoeById(id),
        getReviewsByShoeId(id),
      ]);

      setShoe(shoeData);
      setReviews(reviewsData);
    } catch (error) {
      setErrorMessage("No se pudo cargar el detalle de la zapatilla");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadShoeData();
  }, [id]);

  const handleCreateReview = async (reviewData) => {
    await createReview(reviewData);
    await loadShoeData();
  };
  const handleUpdateReview = async (reviewId, reviewData) => {
  await updateReview(reviewId, reviewData);
  await loadShoeData();
};

const handleDeleteReview = async (reviewId) => {
  const confirmed = window.confirm(
    "¿Seguro que quieres eliminar esta reseña?"
  );

  if (!confirmed) return;

  await deleteReview(reviewId);
  await loadShoeData();
};

  if (isLoading) {
    return (
      <main className="main-container page-section">
        <p>Cargando detalle de la zapatilla...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="main-container page-section">
        <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
      </main>
    );
  }

  if (!shoe) {
    return (
      <main className="main-container page-section">
        <p>No se encontró la zapatilla.</p>
      </main>
    );
  }

  return (
    <main className="main-container page-section">
      <section
        className="detail-grid"
            style={{
            display: "grid",
            gridTemplateColumns: "minmax(280px, 420px) 1fr",
            gap: "32px",
            alignItems: "start",
            marginBottom: "40px",
            }}
      >
        <div
          style={{
            background: "white",
            border: "1px solid var(--color-border)",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <img
            src={shoe.image || "/placeholder-shoe.png"}
            alt={shoe.model}
            onError={(event) => {
            event.target.onerror = null;
            event.target.src = "/placeholder-shoe.png";
            }}
          style={{
            width: "100%",
            maxHeight: "360px",
            objectFit: "contain",
          }}
      />
        </div>

        <div
          style={{
            background: "white",
            border: "1px solid var(--color-border)",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "var(--shadow-sm)",
            display: "grid",
            gap: "16px",
          }}
        >
          <div>
            <p style={{ color: "var(--color-muted)", marginBottom: "6px" }}>
              {shoe.brand?.name || "Marca desconocida"}
            </p>
            <h1 style={{ marginBottom: "12px" }}>{shoe.model}</h1>
            <p style={{ lineHeight: 1.7 }}>{shoe.description}</p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <span
              style={{
                background: "#dbeafe",
                color: "#1d4ed8",
                padding: "8px 12px",
                borderRadius: "999px",
              }}
            >
              {shoe.discipline}
            </span>

            <span
              style={{
                background: "#dcfce7",
                color: "#166534",
                padding: "8px 12px",
                borderRadius: "999px",
              }}
            >
              {shoe.terrain}
            </span>

            <span
              style={{
                background: "#fef3c7",
                color: "#92400e",
                padding: "8px 12px",
                borderRadius: "999px",
              }}
            >
              {shoe.useType}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "16px",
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
        </div>
      </section>

      <section style={{ display: "grid", gap: "24px" }}>
        <div>
          <h2 style={{ marginBottom: "16px" }}>Reseñas</h2>
          <ReviewList
            reviews={reviews}
            onUpdateReview={handleUpdateReview}
            onDeleteReview={handleDeleteReview}
          />
        </div>

        {isAuthenticated ? (
          <ReviewForm shoeId={shoe._id} onSubmitReview={handleCreateReview} />
        ) : (
          <div
            style={{
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <p>
              Inicia sesión para escribir una reseña sobre esta zapatilla.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default ShoeDetail;