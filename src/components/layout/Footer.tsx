/**
 * Componente de pie de página
 * Incluye información de la empresa, enlaces rápidos, servicios,
 * datos de contacto y redes sociales
 */

import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import logoImage from "@/assets/logo-delfin-footer.png";

const Footer = () => {
  // Obtiene el año actual para el copyright
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Logística Delfín SAS Logo" 
                className="w-14 h-14 object-contain" 
              />
              <div>
                <h3 className="text-lg font-bold">Logística Delfín SAS</h3>
                <p className="text-sm text-primary-foreground/80">Movemos tu futuro</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/90 leading-relaxed">
              Conectamos empresas y destinos en todo Colombia con soluciones seguras, 
              eficientes y confiables de transporte de carga.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li className="text-sm text-primary-foreground/90">Transporte Nacional</li>
              <li className="text-sm text-primary-foreground/90">Almacenamiento</li>
              <li className="text-sm text-primary-foreground/90">Recolección Puerta a Puerta</li>
              <li className="text-sm text-primary-foreground/90">Logística Empresarial</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-1 text-accent shrink-0" />
                <a href="mailto:contacto@logisticadelfin.com" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  contacto@logisticadelfin.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-1 text-accent shrink-0" />
                <a href="tel:+573142461933" className="text-sm text-primary-foreground/90 hover:text-accent transition-colors">
                  +57 314 246 1933 - 322 425 69 81
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 text-accent shrink-0" />
                <span className="text-sm text-primary-foreground/90">Colombia - Cobertura Nacional</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-3 mt-4">
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-primary-foreground/10 hover:bg-accent rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 bg-primary-foreground/10 hover:bg-accent rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-primary-foreground/10 hover:bg-accent rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/80">
            <p>© {currentYear} Logística Delfín SAS. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <Link to="/terminos-y-condiciones" className="hover:text-accent transition-colors">
                Términos y Condiciones
              </Link>
              <Link to="/politica-de-privacidad" className="hover:text-accent transition-colors">
                Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
