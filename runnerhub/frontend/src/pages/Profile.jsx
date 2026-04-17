import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Profile() {
  const navigate = useNavigate();
  const { user, updateCurrentUser, deleteCurrentUser } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await updateCurrentUser(formData);
      setSuccessMessage("Perfil actualizado correctamente");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "No se pudo actualizar el perfil"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar tu cuenta? Esta acción no se puede deshacer."
    );

    if (!confirmed) return;

    try {
      await deleteCurrentUser();
      navigate("/");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "No se pudo eliminar la cuenta"
      );
    }
  };

  return (
    <main className="main-container page-section">
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ marginBottom: "12px" }}>Mi perfil</h1>
        <p style={{ color: "var(--color-muted)" }}>
          Desde aquí puedes actualizar tus datos o eliminar tu cuenta.
        </p>
      </header>

      <section
        style={{
          maxWidth: "560px",
          display: "grid",
          gap: "24px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          className="card-surface"
          style={{
            padding: "24px",
            display: "grid",
            gap: "16px",
          }}
        >
          <div>
            <label
              htmlFor="name"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Nombre
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--color-border)",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--color-border)",
              }}
            />
          </div>

          {successMessage && (
            <p style={{ color: "var(--color-accent)" }}>{successMessage}</p>
          )}

          {errorMessage && (
            <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
          )}

          <button type="submit" className="primary-btn" disabled={isSubmitting}>
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>

        <div
          className="card-surface"
          style={{
            padding: "24px",
            display: "grid",
            gap: "12px",
            borderColor: "#fecaca",
          }}
        >
          <h2 style={{ color: "#b91c1c" }}>Zona de peligro</h2>
          <p style={{ color: "var(--color-muted)" }}>
            Si eliminas tu cuenta, perderás el acceso a tu sesión y esta acción
            no se podrá deshacer.
          </p>

          <button
            type="button"
            onClick={handleDeleteAccount}
            style={{
              border: "none",
              background: "#dc2626",
              color: "white",
              padding: "12px 16px",
              borderRadius: "10px",
              cursor: "pointer",
              width: "fit-content",
            }}
          >
            Eliminar mi cuenta
          </button>
        </div>
      </section>
    </main>
  );
}

export default Profile;