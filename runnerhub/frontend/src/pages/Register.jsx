import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    try {
      await register(formData);
      navigate("/");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Error al registrar usuario"
      );
    }
  };

  return (
    <main className="main-container page-section">
      <h1 style={{ marginBottom: "24px" }}>Crear cuenta</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "420px",
          display: "grid",
          gap: "16px",
          background: "white",
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid var(--color-border)" }}
        />

        {errorMessage && (
          <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
        )}

        <button
          type="submit"
          style={{
            border: "none",
            background: "var(--color-primary)",
            color: "white",
            padding: "12px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Registrarse
        </button>
      </form>
    </main>
  );
}

export default Register;