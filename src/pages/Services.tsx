import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Truck, Warehouse, Home, ArrowRight, CheckCircle } from "lucide-react";
import SEO from "@/components/layout/SEO";
import heroServices from "@/assets/hero-services.jpg";

const Services = () => {
  const allServices = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Transporte Nacional de Carga",
      description:
        "Infraestructura robusta para el movimiento de carga pesada y masiva. Conectamos centros de producción, puertos y puntos de venta con total trazabilidad, cumplimiento y seguridad en cada kilómetro.",
      features: ["Seguimiento Satelital 24/7", "Conductores Certificados", "Pólizas de Carga Globales", "Cumplimiento de SLA al 98%"],
    },
    {
      icon: <Warehouse className="w-10 h-10" />,
      title: "Almacenamiento Tecnificado",
      description:
        "Gestión experta en centros de distribución (WMS) con altos estándares de seguridad. Optimizamos tu inventario con tecnología de punta y procesos de picking/packing eficientes.",
      features: ["Seguridad Electrónica 24/7", "Control de Inventario Digital", "Gestión Inteligente de Stock"],
    },
  ];

  return (
    <div className="bg-background">
      <SEO 
        title="Servicios Logísticos" 
        description="Explora nuestras soluciones integrales: transporte nacional de carga pesada, almacenamiento tecnificado y recolección puerta a puerta en toda Colombia."
        keywords="servicios transporte de carga, almacenamiento mercancía, logística integral colombia, recolección de carga"
      />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 scale-105"
          style={{ backgroundImage: `url(${heroServices})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-primary/60 z-10" />

        <div className="container mx-auto px-4 z-20 text-center text-primary-foreground animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 italic tracking-tight">Arquitectura Logística</h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto font-light leading-relaxed">
            Diseñamos soluciones robustas y personalizadas para fortalecer la cadena de suministro de tu empresa.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {allServices.map((service, index) => (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              >
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3">
                    {/* Icon & Title Column */}
                    <div className="bg-gradient-to-br from-primary to-primary-foreground/20 text-primary-foreground p-10 flex flex-col justify-center items-center lg:items-start space-y-4">
                      <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                        <div className="text-accent-foreground">
                          {service.icon}
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-center lg:text-left leading-tight">{service.title}</h3>
                    </div>

                    {/* Description Column */}
                    <div className="p-10 flex flex-col justify-center lg:col-span-2 bg-card">
                      <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                        {service.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <CheckCircle className="w-6 h-6 text-accent shrink-0" />
                            <span className="text-foreground font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <Link to="/contacto">
                          <Button size="lg" className="h-14 px-8 text-lg font-bold" variant="hero">
                            Solicitar Servicio
                            <ArrowRight className="ml-2 w-5 h-5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Decoración */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight">
                ¿Necesitas una solución logistica a tu medida?
              </h2>
              <p className="text-xl text-primary-foreground/80 font-light">
                Nuestro equipo de expertos está listo para diseñar un plan estratégico que optimice tus tiempos y costos operativos.
              </p>
              <div className="pt-6">
                <Link to="/contacto">
                  <Button variant="accent" size="lg" className="text-primary h-16 px-12 text-xl font-black rounded-full hover:scale-105 transition-transform duration-300">
                    Hablar con un Experto
                    <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
