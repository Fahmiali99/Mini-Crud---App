import { Navigate } from "react-router-dom";
import type { MiddlewareProps } from "../types/middleware";

export default function Middleware({
  isAuthenticated,
  isPublic = false,
  children,
}: MiddlewareProps) {
  const token = localStorage.getItem("user-token");
  const tokenTime = localStorage.getItem("user-token-time");
  const TOKEN_DURATION = 24 * 60 * 60 * 1000;
  let tokenValid = false;

  if (token && tokenTime) {
    const tokenAge = Date.now() - parseInt(tokenTime);
    if (tokenAge < TOKEN_DURATION) {
      tokenValid = true;
    } else {
      localStorage.removeItem("user-token");
      localStorage.removeItem("user-token-time");
      tokenValid = false;
    }
  }

  if (isPublic && isAuthenticated && tokenValid) {
    return <Navigate to="/" replace />;
  }

  if (!isPublic && (!isAuthenticated || !tokenValid)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
