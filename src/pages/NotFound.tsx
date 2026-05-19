/**
 * Página de Error 404
 * Se muestra cuando el usuario intenta acceder a una ruta inexistente
 */

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
        {/* Ícono Ilustrativo */}
        <div className="relative inline-block">
          <div className="bg-primary/10 rounded-full p-12 relative z-10">
            <Search size={80} className="text-primary animate-pulse" />
          </div>
          <div className="absolute -top-4 -right-4 bg-accent text-white font-bold text-4xl w-16 h-16 rounded-full flex items-center justify-center ring-8 ring-background z-20">
            !
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-8xl font-black text-primary/20">404</h1>
          <h2 className="text-3xl font-bold text-primary">Página no encontrada</h2>
          <p className="text-muted-foreground text-lg">
            Parece que la ruta que buscas no existe o ha sido movida a otro destino nacional.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <Link to="/">
            <Button size="lg" className="px-8 font-bold h-14">
              <Home className="mr-2 w-5 h-5" />
              Ir al Inicio
            </Button>
          </Link>
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 font-bold h-14 border-2" 
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Regresar
          </Button>
        </div>

        <div className="pt-12 text-muted-foreground/60 text-sm">
          <span>Logística Delfín SAS - Movemos tu futuro</span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
