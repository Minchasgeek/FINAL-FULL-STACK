import { useEffect, useState } from "react";

function BrandForm({ onSubmitBrand, brandToEdit, onCancelEdit }) {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    description: "",
    logo: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (brandToEdit) {
      setFormData({
        name: brandToEdit.name || "",
        country: brandToEdit.country || "",
        description: brandToEdit.description || "",
        logo: brandToEdit.logo || "",
      });
    } else {
      setFormData({
        name: "",
        country: "",
        description: "",
        logo: "",
      });
    }
  }, [brandToEdit]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await onSubmitBrand(formData);

      if (!brandToEdit) {
        setFormData({
          name: "",
          country: "",
          description: "",
          logo: "",
        });
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "No se pudo guardar la marca"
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
      <h2>{brandToEdit ? "Editar marca" : "Crear marca"}</h2>

      <input
        type="text"
        name="name"
        placeholder="Nombre de la marca"
        value={formData.name}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="text"
        name="country"
        placeholder="País"
        value={formData.country}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <textarea
        name="description"
        placeholder="Descripción"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)", resize: "vertical" }}
      />

      <input
        type="text"
        name="logo"
        placeholder="URL del logo (opcional)"
        value={formData.logo}
        onChange={handleChange}
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      {errorMessage && (
        <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
      )}

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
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
          }}
        >
          {isSubmitting
            ? "Guardando..."
            : brandToEdit
            ? "Actualizar marca"
            : "Crear marca"}
        </button>

        {brandToEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            style={{
              border: "1px solid var(--color-border)",
              background: "white",
              padding: "12px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default BrandForm;