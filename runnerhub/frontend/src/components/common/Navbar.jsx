import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="navbar-shell">
      <div className="main-container navbar-inner">
        <Link
          to="/"
          style={{
            fontWeight: 800,
            fontSize: "1.6rem",
            color: "var(--color-secondary)",
            letterSpacing: "-0.5px",
          }}
        >
          RunnerHub
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className="nav-link">
            Inicio
          </NavLink>

          <NavLink to="/shoes" className="nav-link">
            Zapatillas
          </NavLink>

          {isAuthenticated ? (
            <>
              {user?.role === "admin" && (
                <NavLink to="/admin" className="nav-link">
                  Admin
                </NavLink>
              )}

              <span className="user-badge">Hola, {user?.name}</span>

              <button onClick={logout} className="primary-btn">
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>

              <NavLink to="/register" className="primary-btn">
                Registro
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;