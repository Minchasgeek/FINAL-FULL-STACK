import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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
    <main className="main-container page-section auth-page">
      <section className="auth-layout">
        <div className="auth-info">
          <h1>Crea tu cuenta en RunnerHub</h1>
          <p>
            Regístrate para guardar tu sesión, publicar reseñas, explorar el
            catálogo con más detalle y formar parte de la plataforma.
          </p>

          <ul className="auth-feature-list">
            <li>Accede al catálogo completo y sus reseñas.</li>
            <li>Publica opiniones sobre tus zapatillas favoritas.</li>
            <li>Gestiona tu perfil desde la aplicación.</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="auth-card">
          <div>
            <h2>Crear cuenta</h2>
            <p style={{ color: "var(--color-muted)" }}>
              Completa el formulario para registrarte.
            </p>
          </div>

          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid var(--color-border)",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid var(--color-border)",
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid var(--color-border)",
            }}
          />

          {errorMessage && (
            <p style={{ color: "var(--color-danger)" }}>{errorMessage}</p>
          )}

          <button type="submit" className="primary-btn">
            Registrarse
          </button>

          <p style={{ color: "var(--color-muted)", textAlign: "center" }}>
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Register;