import { useEffect, useState } from "react";
import {
  createBrand,
  deleteBrand,
  getBrands,
  updateBrand,
} from "../services/brands.service";
import {
  createShoe,
  deleteShoe,
  getShoes,
  updateShoe,
} from "../services/shoes.service";
import { getUsers, deleteUserById } from "../services/users.service";
import { getAllReviews, deleteReview } from "../services/reviews.service";
import BrandForm from "../components/admin/BrandForm";
import ShoeForm from "../components/admin/ShoeForm";

function AdminDashboard() {
  const [brands, setBrands] = useState([]);
  const [shoes, setShoes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [brandToEdit, setBrandToEdit] = useState(null);
  const [shoeToEdit, setShoeToEdit] = useState(null);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);

  const loadAdminData = async () => {
  setIsLoading(true);

  try {
    const [brandsData, shoesData, usersData, reviewsData] = await Promise.all([
      getBrands(),
      getShoes(),
      getUsers(),
      getAllReviews(),
    ]);

    setBrands(brandsData);
    setShoes(shoesData);
    setUsers(usersData);
    setReviews(reviewsData);
  } catch (error) {
    console.error("Error cargando datos de admin:", error);
  } finally {
    setIsLoading(false);
  }
};

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleSubmitBrand = async (brandData) => {
    if (brandToEdit) {
      await updateBrand(brandToEdit._id, brandData);
      setBrandToEdit(null);
    } else {
      await createBrand(brandData);
    }

    await loadAdminData();
  };

  const handleSubmitShoe = async (shoeData) => {
    if (shoeToEdit) {
      await updateShoe(shoeToEdit._id, shoeData);
      setShoeToEdit(null);
    } else {
      await createShoe(shoeData);
    }

    await loadAdminData();
  };

  const handleDeleteBrand = async (id) => {
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar esta marca?"
    );

    if (!confirmed) return;

    await deleteBrand(id);
    if (brandToEdit?._id === id) setBrandToEdit(null);
    await loadAdminData();
  };

  const handleDeleteShoe = async (id) => {
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar esta zapatilla?"
    );

    if (!confirmed) return;

    await deleteShoe(id);
    if (shoeToEdit?._id === id) setShoeToEdit(null);
    await loadAdminData();
  };
  const handleDeleteUser = async (id) => {
  const confirmed = window.confirm(
    "¿Seguro que quieres eliminar este usuario?"
  );

  if (!confirmed) return;

  await deleteUserById(id);
  await loadAdminData();
};

const handleDeleteAdminReview = async (id) => {
  const confirmed = window.confirm(
    "¿Seguro que quieres eliminar esta reseña?"
  );

  if (!confirmed) return;

  await deleteReview(id);
  await loadAdminData();
};

  return (
    <main className="main-container page-section">
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ marginBottom: "12px" }}>Panel de administración</h1>
        <p style={{ color: "var(--color-muted)" }}>
          Gestiona marcas y zapatillas del catálogo.
        </p>
      </header>

      <section
        className="admin-grid"
        style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "24px",
        marginBottom: "40px",
            }}
      >
        <BrandForm
          onSubmitBrand={handleSubmitBrand}
          brandToEdit={brandToEdit}
          onCancelEdit={() => setBrandToEdit(null)}
        />

        <ShoeForm
          brands={brands}
          onSubmitShoe={handleSubmitShoe}
          shoeToEdit={shoeToEdit}
          onCancelEdit={() => setShoeToEdit(null)}
        />
      </section>

      {isLoading ? (
        <p>Cargando datos del panel...</p>
      ) : (
        <section
          className="admin-grid"
            style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            }}
        >
          <div
            style={{
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h2 style={{ marginBottom: "16px" }}>Marcas ({brands.length})</h2>

            <div
                style={{
                  display: "grid",
                  gap: "12px",
                  maxHeight: "520px",
                  overflowY: "auto",
                  paddingRight: "6px",
                }}
>
              {brands.map((brand) => (
                <div key={brand._id} className="admin-item-row">
                  <div>
                    <strong>{brand.name}</strong>
                    <p style={{ color: "var(--color-muted)" }}>{brand.country}</p>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      onClick={() => setBrandToEdit(brand)}
                      style={{
                        border: "none",
                        background: "#dbeafe",
                        color: "#1d4ed8",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => handleDeleteBrand(brand._id)}
                      style={{
                        border: "none",
                        background: "#fee2e2",
                        color: "#b91c1c",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <h2 style={{ marginBottom: "16px" }}>
              Zapatillas ({shoes.length})
            </h2>

            <div
                style={{
                    display: "grid",
                    gap: "12px",
                    maxHeight: "520px",
                    overflowY: "auto",
                    paddingRight: "6px",
                }}
>
              {shoes.map((shoe) => (
                <div key={shoe._id} className="admin-item-row">
                  <div>
                    <strong>{shoe.model}</strong>
                    <p style={{ color: "var(--color-muted)" }}>
                      {shoe.brand?.name} · {shoe.discipline}
                    </p>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      onClick={() => setShoeToEdit(shoe)}
                      style={{
                        border: "none",
                        background: "#dbeafe",
                        color: "#1d4ed8",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => handleDeleteShoe(shoe._id)}
                      style={{
                        border: "none",
                        background: "#fee2e2",
                        color: "#b91c1c",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section
  className="admin-grid"
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    marginTop: "24px",
  }}
>
  <div
    style={{
      background: "white",
      border: "1px solid var(--color-border)",
      borderRadius: "16px",
      padding: "20px",
      boxShadow: "var(--shadow-sm)",
    }}
  >
    <h2 style={{ marginBottom: "16px" }}>Usuarios ({users.length})</h2>

    <div
      style={{
        display: "grid",
        gap: "12px",
        maxHeight: "520px",
        overflowY: "auto",
        paddingRight: "6px",
      }}
    >
      {users.map((userItem) => (
        <div key={userItem._id} className="admin-item-row">
          <div>
            <strong>{userItem.name}</strong>
            <p style={{ color: "var(--color-muted)" }}>{userItem.email}</p>
            <p style={{ color: "var(--color-muted)" }}>
              Rol: {userItem.role}
            </p>
          </div>

          <button
            onClick={() => handleDeleteUser(userItem._id)}
            style={{
              border: "none",
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "8px 10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Borrar
          </button>
        </div>
      ))}
    </div>
  </div>

  <div
    style={{
      background: "white",
      border: "1px solid var(--color-border)",
      borderRadius: "16px",
      padding: "20px",
      boxShadow: "var(--shadow-sm)",
    }}
  >
    <h2 style={{ marginBottom: "16px" }}>Reseñas ({reviews.length})</h2>

    <div
      style={{
        display: "grid",
        gap: "12px",
        maxHeight: "520px",
        overflowY: "auto",
        paddingRight: "6px",
      }}
    >
      {reviews.map((review) => (
        <div key={review._id} className="admin-item-row">
          <div>
            <strong>{review.user?.name || "Usuario"}</strong>
            <p style={{ color: "var(--color-muted)" }}>
              {review.shoe?.model || "Zapatilla"}
            </p>
            <p style={{ color: "var(--color-muted)" }}>
              {review.rating}/5 · {review.comment}
            </p>
          </div>

          <button
            onClick={() => handleDeleteAdminReview(review._id)}
            style={{
              border: "none",
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "8px 10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Borrar
          </button>
        </div>
      ))}
    </div>
  </div>
</section>
    </main>
  );
}

export default AdminDashboard;