import { createBrowserRouter } from "react-router-dom";
import Ui from "../pages/ui";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";

export const router = createBrowserRouter([
  { path: "/", element: <LoginPage /> },         
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/app", element: <Ui /> },
]);

