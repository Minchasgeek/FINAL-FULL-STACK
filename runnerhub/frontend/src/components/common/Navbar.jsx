import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar-shell">
      <div className="main-container navbar-inner">
        <Link
          to="/"
          onClick={handleCloseMenu}
          style={{
            fontWeight: 800,
            fontSize: "1.6rem",
            color: "var(--color-secondary)",
            letterSpacing: "-0.5px",
          }}
        >
          RunnerHub
        </Link>

        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Abrir o cerrar menú"
        >
          ☰
        </button>

        <nav className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}>
          <NavLink to="/" className="nav-link" onClick={handleCloseMenu}>
            Inicio
          </NavLink>

          <NavLink to="/shoes" className="nav-link" onClick={handleCloseMenu}>
            Zapatillas
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/profile"
                className="nav-link"
                onClick={handleCloseMenu}
              >
                Perfil
              </NavLink>

              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  className="nav-link"
                  onClick={handleCloseMenu}
                >
                  Admin
                </NavLink>
              )}

              <span className="user-badge">Hola, {user?.name}</span>

              <button
                onClick={() => {
                  logout();
                  handleCloseMenu();
                }}
                className="primary-btn"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="nav-link"
                onClick={handleCloseMenu}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="primary-btn"
                onClick={handleCloseMenu}
              >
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