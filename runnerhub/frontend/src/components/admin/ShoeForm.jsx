import { useEffect, useState } from "react";

function ShoeForm({ brands, onSubmitShoe, shoeToEdit, onCancelEdit }) {
  const [formData, setFormData] = useState({
    model: "",
    brand: "",
    discipline: "",
    terrain: "",
    useType: "",
    drop: "",
    weight: "",
    price: "",
    description: "",
    image: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (shoeToEdit) {
      setFormData({
        model: shoeToEdit.model || "",
        brand: shoeToEdit.brand?._id || shoeToEdit.brand || "",
        discipline: shoeToEdit.discipline || "",
        terrain: shoeToEdit.terrain || "",
        useType: shoeToEdit.useType || "",
        drop: shoeToEdit.drop || "",
        weight: shoeToEdit.weight || "",
        price: shoeToEdit.price || "",
        description: shoeToEdit.description || "",
        image: shoeToEdit.image || "",
      });
    } else {
      setFormData({
        model: "",
        brand: "",
        discipline: "",
        terrain: "",
        useType: "",
        drop: "",
        weight: "",
        price: "",
        description: "",
        image: "",
      });
    }
  }, [shoeToEdit]);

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
      await onSubmitShoe({
        ...formData,
        drop: Number(formData.drop),
        weight: Number(formData.weight),
        price: Number(formData.price),
      });

      if (!shoeToEdit) {
        setFormData({
          model: "",
          brand: "",
          discipline: "",
          terrain: "",
          useType: "",
          drop: "",
          weight: "",
          price: "",
          description: "",
          image: "",
        });
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "No se pudo guardar la zapatilla"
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
      <h2>{shoeToEdit ? "Editar zapatilla" : "Crear zapatilla"}</h2>

      <input
        type="text"
        name="model"
        placeholder="Modelo"
        value={formData.model}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <select
        name="brand"
        value={formData.brand}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      >
        <option value="">Selecciona una marca</option>
        {brands.map((brand) => (
          <option key={brand._id} value={brand._id}>
            {brand.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        name="discipline"
        placeholder="Disciplina"
        value={formData.discipline}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="text"
        name="terrain"
        placeholder="Terreno"
        value={formData.terrain}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="text"
        name="useType"
        placeholder="Tipo de uso"
        value={formData.useType}
        onChange={handleChange}
        required
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="number"
        name="drop"
        placeholder="Drop (mm)"
        value={formData.drop}
        onChange={handleChange}
        required
        min="0"
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="number"
        name="weight"
        placeholder="Peso (g)"
        value={formData.weight}
        onChange={handleChange}
        required
        min="0"
        style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
      />

      <input
        type="number"
        name="price"
        placeholder="Precio (€)"
        value={formData.price}
        onChange={handleChange}
        required
        min="0"
        step="0.01"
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
        name="image"
        placeholder="URL imagen (opcional)"
        value={formData.image}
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
            : shoeToEdit
            ? "Actualizar zapatilla"
            : "Crear zapatilla"}
        </button>

        {shoeToEdit && (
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

export default ShoeForm;