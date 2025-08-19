import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const isLogin = localStorage.getItem("isLogin") === "true";

  console.log("ProtectedRoute: token =", token);
  console.log("ProtectedRoute: isLogin =", isLogin);

  return token && isLogin ? children : <Navigate to="/user/login" />;
};
