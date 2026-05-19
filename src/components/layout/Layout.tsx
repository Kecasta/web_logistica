/**
 * Componente de Layout principal
 * Envuelve todas las páginas con la estructura común: navbar, contenido y footer
 * Mantiene la navbar fija en la parte superior
 */

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
