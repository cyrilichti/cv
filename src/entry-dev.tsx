import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes";

const root = document.getElementById("root");
if (root) createRoot(root).render(<RouterProvider router={routes} />);
