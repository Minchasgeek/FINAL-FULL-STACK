import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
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
      await login(formData);
      navigate("/");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Error al iniciar sesión"
      );
    }
  };

  return (
    <main className="main-container page-section auth-page">
      <section className="auth-layout">
        <div className="auth-info">
          <h1>Vuelve a RunnerHub</h1>
          <p>
            Inicia sesión para publicar reseñas, gestionar tu perfil y acceder a
            una experiencia más completa dentro del catálogo de zapatillas.
          </p>

          <ul className="auth-feature-list">
            <li>Consulta tus reseñas y participa en la comunidad.</li>
            <li>Accede a tu perfil y gestiona tu cuenta.</li>
            <li>Si eres admin, controla marcas, zapatillas y comentarios.</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="auth-card">
          <div>
            <h2>Iniciar sesión</h2>
            <p style={{ color: "var(--color-muted)" }}>
              Introduce tus credenciales para acceder.
            </p>
          </div>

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
            Entrar
          </button>

          <p style={{ color: "var(--color-muted)", textAlign: "center" }}>
            ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;