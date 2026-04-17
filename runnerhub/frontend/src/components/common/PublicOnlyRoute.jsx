import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function PublicOnlyRoute({ children }) {
  const { user, isCheckingAuth } = useAuth();

  if (isCheckingAuth) {
    return <p className="main-container page-section">Cargando sesión...</p>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PublicOnlyRoute;