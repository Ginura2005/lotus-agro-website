import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Agriculture from "./pages/Agriculture";
import WasteManagement from "./pages/WasteManagement";
import Marketplace from "./pages/Marketplace";
import ProductDetail from "./pages/ProductDetail";
import Technology from "./pages/Technology";
import About from "./pages/About";
import Partner from "./pages/Partner";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import Solutions from "./pages/Solutions";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "agriculture",
        element: <Agriculture />,
      },
      {
        path: "waste-management",
        element: <WasteManagement />,
      },
      {
        path: "marketplace",
        element: <Marketplace />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "technology",
        element: <Technology />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "partner",
        element: <Partner />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "solutions",
        element: <Solutions />,
      },
      {
        path: "admin-bio-trend",
        element: <Admin />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
