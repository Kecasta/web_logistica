import React, { useState } from "react";
import { MapPin, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface City {
  id: string;
  name: string;
  x: number; // Porcentaje en X
  y: number; // Porcentaje en Y
  type: string;
  details: string;
}

const cities: City[] = [
  { id: "bog", name: "Bogotá", x: 48, y: 55, type: "Centro logístico", details: "Base central de operaciones y distribución nacional." },
  { id: "med", name: "Medellín", x: 38, y: 40, type: "Recogida Puerta a Puerta", details: "Conexión estratégica con el occidente y norte." },
  { id: "cal", name: "Cali", x: 30, y: 65, type: "Sucursal", details: "Punto clave para el suroccidente colombiano." },
  { id: "bar", name: "Barranquilla", x: 42, y: 12, type: "Recogida Puerta a Puerta", details: "Operaciones portuarias y logística marítima." },
  { id: "bue", name: "Buenaventura", x: 24, y: 62, type: "Recogida Puerta a Puerta", details: "Puerta de entrada del Pacífico." },
  { id: "cuc", name: "Cúcuta", x: 55, y: 35, type: "Recogida Puerta a Puerta", details: "Logística binacional y comercio exterior." },
  { id: "buc", name: "Bucaramanga", x: 50, y: 40, type: "Recogida Puerta a Puerta", details: "Conexión con el oriente profundo." },
  { id: "per", name: "Pereira", x: 35, y: 54, type: "Recogida Puerta a Puerta", details: "Corazón de la zona cafetera y distribución regional." },
  { id: "vil", name: "Villavicencio", x: 55, y: 65, type: "Recogida Puerta a Puerta", details: "Portal de los Llanos Orientales y conexión estratégica." },
];

const CoverageMap = () => {
  const [hoveredCity, setHoveredCity] = useState<City | null>(null);

  return (
    <div className="relative w-full aspect-[4/5] bg-primary/5 rounded-[2.5rem] overflow-hidden border-8 border-muted shadow-2xl group">
      {/* Fondo de mapa (Contorno de Colombia simplificado en SVG) */}
      <svg 
        viewBox="0 0 100 120" 
        className="w-full h-full p-4 drop-shadow-[0_0_20px_rgba(31,58,138,0.2)]"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M48 5C45 3 40 4 38 6C35 8 34 10 32 12C30 14 26 15 24 17C22 19 23 21 24 23C25 25 28 26 30 28C32 30 33 33 31 35C29 37 25 38 22 40C19 42 18 45 18 48C18 51 20 54 22 56C24 58 26 60 26 63C26 66 23 68 21 71C19 74 20 77 22 80C24 83 28 85 32 87C36 89 40 92 43 95C46 98 50 102 55 105C60 108 65 112 70 115C75 118 78 116 82 114C86 112 88 108 90 104C92 100 90 96 88 92C86 88 83 85 81 81C79 77 78 74 79 71C80 68 83 66 86 63C89 60 92 56 93 52C94 48 93 44 91 40C89 36 85 33 82 30C79 27 76 24 74 21C72 18 71 14 68 11C65 8 60 6 55 4C50 2 48 5 48 5Z"
          fill="url(#colombiaGradient)"
          className="animate-pulse-slow"
        />
        <defs>
          <linearGradient id="colombiaGradient" x1="50" y1="0" x2="50" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1e3a8a" stopOpacity="0.8" />
            <stop offset="1" stopColor="#0f172a" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        
        {/* Líneas de rutas (decorativas) */}
        <path 
          d="M48 55 L38 40 M48 55 L30 65 M38 40 L42 12 M48 55 L55 35 M48 55 L55 65" 
          stroke="rgba(249,115,22,0.3)" 
          strokeWidth="0.5" 
          strokeDasharray="2 2"
        />
      </svg>

      {/* Marcadores de ciudades */}
      {cities.map((city) => (
        <div
          key={city.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-30"
          style={{ left: `${city.x}%`, top: `${city.y}%` }}
          onMouseEnter={() => setHoveredCity(city)}
          onMouseLeave={() => setHoveredCity(null)}
          onClick={() => setHoveredCity((prev) => (prev?.id === city.id ? null : city))}
        >
          <div className="relative">
            {/* Punto interactivo */}
            <div className={cn(
              "w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-pointer transition-all duration-300",
              hoveredCity?.id === city.id 
                ? "bg-secondary scale-150 animate-glow" 
                : "bg-accent/80 hover:bg-secondary hover:scale-125"
            )} />
            
            {/* Etiqueta de ciudad */}
            <span className={cn(
              "absolute top-5 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-tighter bg-white/90 px-1 rounded shadow-sm whitespace-nowrap opacity-60 pointer-events-none transition-opacity",
              hoveredCity?.id === city.id && "opacity-100"
            )}>
              {city.name}
            </span>
          </div>
        </div>
      ))}

      {/* Tooltip Dinámico */}
      <div className={cn(
        "absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-accent/20 transition-all duration-500 transform z-40",
        hoveredCity ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-95 pointer-events-none"
      )}>
        {hoveredCity && (
          <div className="flex items-start gap-4">
            <div className="bg-accent/20 p-3 rounded-xl">
              <MapPin className="text-secondary w-6 h-6" />
            </div>
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <h4 className="text-xl font-bold text-primary leading-none">{hoveredCity.name}</h4>
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{hoveredCity.type}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-snug">{hoveredCity.details}</p>
            </div>
          </div>
        )}
      </div>

      {/* Instrucción inicial */}
      {!hoveredCity && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <div className="bg-primary/80 text-primary-foreground px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 backdrop-blur-sm">
            <Info className="w-4 h-4" />
            Toca los puntos para explorar
          </div>
        </div>
      )}
    </div>
  );
};

export default CoverageMap;
