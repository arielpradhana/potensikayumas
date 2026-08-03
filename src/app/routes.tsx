import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import Katalog from "./pages/Katalog";
import Agrowisata from "./pages/Agrowisata";
import UMKMDetail from "./pages/UMKMDetail";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "katalog", Component: Katalog },
      { path: "agrowisata", Component: Agrowisata },
      { path: "umkm/:slug", Component: UMKMDetail },
      { path: "*", Component: NotFound },
    ],
  },
]);
