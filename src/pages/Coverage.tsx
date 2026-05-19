import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Navigation, Globe, CheckCircle2 } from "lucide-react";
import SEO from "@/components/layout/SEO";
import CoverageMap from "@/components/CoverageMap";

const Coverage = () => {
  // Ciudades principales con cobertura
  const cities = [
    { name: "Bogotá", status: "Disponible", type: "Centro logístico" },
    { name: "Medellín", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Cali", status: "Disponible", type: "Sucursal" },
    { name: "Barranquilla", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Buenaventura", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Cúcuta", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Bucaramanga", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Pereira", status: "Disponible", type: "Recogida Puerta a Puerta" },
    { name: "Villavicencio", status: "Disponible", type: "Recogida Puerta a Puerta" },
  ];

  // Rutas estratégicas
  const routes = [
    "Bogotá — Cali (Buenaventura)",
    "Bogotá — Los Llanos Orientales",
    "Bogotá — Medellín — Costa Atlántica",
    "Cali — Pereira — Medellín",
    "Bogotá — Bucaramanga — Cúcuta",
    "Costa Atlántica — Interior del país",
  ];

  return (
    <div className="bg-background">
      <SEO 
        title="Cobertura Nacional" 
        description="Llegamos a todo el territorio nacional con eficacia y seguridad. Conoce nuestras rutas estratégicas y puntos de operación en Colombia."
        keywords="cobertura logística colombia, rutas de transporte, bogotá cali medellín, logística nacional"
      />

      {/* Hero simple */}
      <section className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <Globe className="w-16 h-16 mx-auto mb-6 text-accent animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 italic">Conectividad Nacional</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-light leading-relaxed">
            Nuestra red logística se extiende por toda Colombia, garantizando entregas eficientes en centros urbanos, puertos y zonas industriales.
          </p>
        </div>
        {/* Decoración abstracta de líneas */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,100 M100,0 L0,100" stroke="currentColor" strokeWidth="0.1" />
          </svg>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Mapa Interactivo */}
            <div className="relative">
              <CoverageMap />
              <div className="hidden lg:block absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-8 rounded-[2rem] shadow-2xl max-w-xs z-50 border-4 border-white animate-fade-in group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <MapPin className="text-secondary w-6 h-6" />
                  </div>
                  <span className="font-black text-xl tracking-tight">100% Cobertura</span>
                </div>
                <p className="text-sm opacity-90 leading-relaxed italic">Operamos en todos los departamentos de Colombia, incluyendo zonas fronterizas y puertos internacionales con personal propio.</p>
              </div>
            </div>

            {/* Texto de cobertura y rutas */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-extrabold text-primary mb-6 flex items-center gap-4 italic">
                  <Navigation className="text-accent w-10 h-10" />
                  Rutas Estratégicas
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Nuestras rutas están diseñadas bajo esquemas de seguridad avanzada y optimización de tiempos, garantizando que tu carga llegue intacta y puntual a su destino.
                </p>
                <div className="space-y-4">
                  {routes.map((route, idx) => (
                    <Card key={idx} className="border-0 shadow-sm hover:shadow-md transition-all hover:translate-x-2 bg-gradient-to-r from-muted to-transparent">
                      <CardContent className="p-4 flex items-center gap-4">
                        <CheckCircle2 className="text-accent w-6 h-6 shrink-0" />
                        <span className="font-bold text-primary">{route}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Ciudades Grid */}
          <div className="bg-muted/30 p-8 md:p-16 rounded-[3rem] border border-muted shadow-inner">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-4xl font-extrabold text-primary mb-4 italic">Hubs Logísticos</h2>
              <p className="text-muted-foreground text-lg">Puntos estratégicos donde gestionamos tu mercancía con tecnología y personal experto.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {cities.map((city, idx) => (
                <Card key={idx} className="border-0 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 group">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-foreground bg-accent px-3 py-1 rounded-full">
                        {city.status}
                      </span>
                      <MapPin className="text-primary/20 w-6 h-6 group-hover:text-secondary transition-colors" />
                    </div>
                    <h3 className="text-2xl font-black text-primary mb-2 line-clamp-1">{city.name}</h3>
                    <p className="text-sm text-muted-foreground italic font-medium">{city.type}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Coverage;
