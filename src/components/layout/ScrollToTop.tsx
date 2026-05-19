import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Componente que reinicia el scroll a la parte superior (0,0)
 * cada vez que cambia la ruta de navegación.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
