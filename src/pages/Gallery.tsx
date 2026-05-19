/**
 * Página de Galería de Logística Delfín SAS
 * Muestra fotos de la flota, bodegas y operaciones diarias
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Eye, Camera } from "lucide-react";

const Gallery = () => {
  // Mock de datos para la galería
  const photos = [
    {
      id: 1,
      category: "flota",
      title: "Camión de Carga Pesada",
      url: "/src/assets/tractomula_carga_pesada.png",
    },
    {
      id: 2,
      category: "bodega",
      title: "Centro de Distribución",
      url: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      category: "operacion",
      title: "Despacho de Mercancía",
      url: "https://images.unsplash.com/photo-1549194388-2469d59ec75c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 4,
      category: "flota",
      title: "Transporte Nacional",
      url: "/src/assets/transporte_nacional_logistica_delfin_final.png",
    },
    {
      id: 5,
      category: "bodega",
      title: "Control de Inventario",
      url: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 6,
      category: "operacion",
      title: "Logística en Puerto",
      url: "/src/assets/logistica_puerto.png",
    },
  ];

  const categories = [
    { id: "todos", label: "Todos" },
    { id: "flota", label: "Nuestra Flota" },
    { id: "bodega", label: "Bodegas" },
    { id: "operacion", label: "Operaciones" },
  ];

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Camera size={20} />
            <span className="font-semibold text-sm">Visualiza nuestra labor</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Galería de Operaciones</h1>
          <p className="text-lg text-muted-foreground">
            Conoce de cerca nuestras instalaciones, flota de vehículos y el día a día 
            del equipo que mueve tus sueños por todo el país.
          </p>
        </div>

        {/* Galería con Filtros */}
        <Tabs defaultValue="todos" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-muted p-1 rounded-xl">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id} 
                  className="rounded-lg px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="todos" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {photos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
              ))}
            </div>
          </TabsContent>

          {categories.filter(c => c.id !== "todos").map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {photos.filter(p => p.category === cat.id).map((photo) => (
                  <PhotoCard key={photo.id} photo={photo} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

// Componente auxiliar para cada foto de la galería
const PhotoCard = ({ photo }: { photo: any }) => (
  <Card className="group overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500 rounded-2xl">
    <CardContent className="p-0 relative h-72 bg-muted/50 overflow-hidden flex items-center justify-center">
      <img 
        src={photo.url} 
        alt={photo.title} 
        className={cn(
          "w-full h-full transition-transform duration-700 group-hover:scale-110",
          photo.id === 4 ? "object-contain p-2" : "object-cover"
        )}
      />
      {/* Overlay al hacer hover */}
      <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
        <Eye className="text-accent mb-3 w-10 h-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
        <h3 className="text-white text-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
          {photo.title}
        </h3>
        <span className="text-accent-foreground/80 text-sm mt-2 font-medium capitalize">
          {photo.category}
        </span>
      </div>
    </CardContent>
  </Card>
);

export default Gallery;
