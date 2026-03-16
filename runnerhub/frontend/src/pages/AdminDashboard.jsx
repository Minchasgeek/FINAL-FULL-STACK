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
import BrandForm from "../components/admin/BrandForm";
import ShoeForm from "../components/admin/ShoeForm";

function AdminDashboard() {
  const [brands, setBrands] = useState([]);
  const [shoes, setShoes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [brandToEdit, setBrandToEdit] = useState(null);
  const [shoeToEdit, setShoeToEdit] = useState(null);

  const loadAdminData = async () => {
    setIsLoading(true);

    try {
      const [brandsData, shoesData] = await Promise.all([
        getBrands(),
        getShoes(),
      ]);

      setBrands(brandsData);
      setShoes(shoesData);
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

            <div style={{ display: "grid", gap: "12px" }}>
              {brands.slice(0, 12).map((brand) => (
                <div
                  key={brand._id}
                  style={{
                    paddingBottom: "12px",
                    borderBottom: "1px solid var(--color-border)",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    alignItems: "start",
                  }}
                >
                  <div>
                    <strong>{brand.name}</strong>
                    <p style={{ color: "var(--color-muted)" }}>{brand.country}</p>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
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

            <div style={{ display: "grid", gap: "12px" }}>
              {shoes.slice(0, 12).map((shoe) => (
                <div
                  key={shoe._id}
                  style={{
                    paddingBottom: "12px",
                    borderBottom: "1px solid var(--color-border)",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    alignItems: "start",
                  }}
                >
                  <div>
                    <strong>{shoe.model}</strong>
                    <p style={{ color: "var(--color-muted)" }}>
                      {shoe.brand?.name} · {shoe.discipline}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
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
    </main>
  );
}

export default AdminDashboard;