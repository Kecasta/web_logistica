/**
 * Componente de Página de Inicio
 * Combina secciones dinámicas como Hero, Estadísticas, Servicios destacados,
 * Testimonios y un fuerte llamado a la acción.
 */

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Truck, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ArrowRight, 
  BadgeCheck, 
  Users, 
  Globe 
} from "lucide-react";
import SEO from "@/components/layout/SEO";
import heroImage from "@/assets/hero-services.jpg";

const Home = () => {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <SEO 
        title="Inicio" 
        description="Lideramos la logística nacional en Colombia con precisión y confianza. Expertos en transporte de carga pesada, almacenamiento y distribución inteligente."
        keywords="logística colombia, transporte de carga nacional, carga pesada, almacenamiento de mercancía, transporte terrestre"
      />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Imagen de fondo con overlay degradado */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-slow-zoom"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent z-10" />

        <div className="container mx-auto px-4 z-20 text-primary-foreground">
          <div className="max-w-3xl space-y-8 animate-fade-up">
            <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full font-bold text-sm uppercase tracking-wider mb-2">
              Excelencia en transporte nacional
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Lideramos tu logística con <br />
              <span className="text-secondary">precisión y confianza</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed font-light">
              Conectamos tu empresa con los principales centros comerciales y puertos de Colombia a través de soluciones de carga pesada, almacenamiento y distribución inteligente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/contacto">
                <Button size="lg" className="text-lg w-full sm:w-auto h-16 px-10 font-bold" variant="hero">
                  Cotizar ahora
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </Link>
              <Link to="/servicios">
                <Button variant="outline" size="lg" className="text-lg w-full sm:w-auto h-16 px-10 font-bold bg-white/10 hover:bg-white/20 border-white text-white">
                  Ver servicios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section / Cinta de confianza */}
      <section className="bg-muted py-12 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatItem icon={<Truck />} label="Modernos" value="Vehículos" />
            <StatItem icon={<MapPin />} label="Rutas Nacionales" value="100%" />
            <StatItem icon={<Users />} label="Clientes Satisfechos" value="+200" />
            <StatItem icon={<Globe />} label="Cobertura" value="Nacional" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-bold text-accent uppercase tracking-[0.2em] mb-4">¿Por qué elegirnos?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6">Excelencia en cada kilómetro</h3>
            <p className="text-lg text-muted-foreground italic">
              Nuestra prioridad es la integridad de tu mercancía y la puntualidad que tu negocio requiere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<ShieldCheck className="w-12 h-12" />}
              title="Seguridad Integral"
              description="Protección total de tu mercancía con monitoreo satelital 24/7 y pólizas de carga de amplia cobertura."
            />
            <FeatureCard 
              icon={<Clock className="w-12 h-12" />}
              title="Cumplimiento Exacto"
              description="Garantizamos un nivel de servicio (SLA) del 98%, cumpliendo con los cronogramas más exigentes del mercado nacional."
            />
            <FeatureCard 
              icon={<BadgeCheck className="w-12 h-12" />}
              title="Calidad Certificada"
              description="Nuestros procesos están estandarizados bajo los más altos niveles de exigencia de la industria logística colombiana."
            />
          </div>
        </div>
      </section>

      {/* Mini Services Preview */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-4xl font-bold text-primary">Soluciones integrales para tu logística</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                No solo transportamos carga; optimizamos tu cadena de suministro con servicios complementarios diseñados para tu tranquilidad.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-lg font-medium text-foreground">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-xs">1</span>
                  Transporte Nacional de Carga Pesada
                </li>
                <li className="flex items-center gap-3 text-lg font-medium text-foreground">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-xs">2</span>
                  Almacenamiento y Gestión de Inventarios
                </li>
              </ul>
              <div className="pt-6">
                <Link to="/servicios">
                  <Button variant="hero" size="lg" className="h-14 px-8 text-lg font-bold">
                    Explorar todos los servicios
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10 hover:border-primary/30 transition-colors">
                    <Truck className="w-10 h-10 text-primary mb-4" />
                    <h4 className="font-bold text-xl">Flota Moderna</h4>
                    <p className="text-sm text-muted-foreground">Vehículos equipados con la mejor tecnología.</p>
                  </div>
                  <div className="bg-accent/5 p-8 rounded-[2rem] border border-accent/10 hover:border-accent/30 transition-colors">
                    <ShieldCheck className="w-10 h-10 text-accent mb-4" />
                    <h4 className="font-bold text-xl">Respaldo</h4>
                    <p className="text-sm text-muted-foreground">Confianza total en cada entrega.</p>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="bg-accent/5 p-8 rounded-[2rem] border border-accent/10 hover:border-accent/30 transition-colors">
                    <MapPin className="w-10 h-10 text-accent mb-4" />
                    <h4 className="font-bold text-xl">Rutas</h4>
                    <p className="text-sm text-muted-foreground">Llegamos a donde otros no llegan.</p>
                  </div>
                  <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10 hover:border-primary/30 transition-colors">
                    <Users className="w-10 h-10 text-primary mb-4" />
                    <h4 className="font-bold text-xl">Expertos</h4>
                    <p className="text-sm text-muted-foreground">Personal capacitado operando su carga.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Decoración abstracta */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -ml-32 -mb-32" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-extrabold text-primary-foreground">
                ¿Listo para elevar tu logística?
              </h2>
              <p className="text-xl md:text-2xl text-primary-foreground/80 font-light">
                Solicita una cotización personalizada hoy mismo y descubre por qué somos los mejores aliados logísticos.
              </p>
              <div className="pt-8">
                <Link to="/contacto">
                  <Button variant="accent" size="lg" className="text-primary h-16 px-12 text-xl font-black rounded-full hover:scale-105 transition-transform duration-300">
                    Solicitar Cotización Gratis
                    <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </Link>
              </div>
              <p className="text-primary-foreground/60 text-sm italic">O llámanos directamente al +57 314 246 1933</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Componentes auxiliares para organización visual del código
const StatItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="flex flex-col items-center text-center space-y-2">
    <div className="text-accent mb-1 transform hover:scale-110 transition-transform">
      {icon}
    </div>
    <span className="text-3xl font-black text-primary">{value}</span>
    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{label}</span>
  </div>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-card p-10 rounded-[2.5rem] shadow-xl border border-border/50 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 cursor-default">
    <div className="text-primary mb-8 bg-primary/5 w-20 h-20 rounded-2xl flex items-center justify-center">
      {icon}
    </div>
    <h4 className="text-2xl font-bold text-primary mb-4">{title}</h4>
    <p className="text-muted-foreground leading-relaxed italic">{description}</p>
  </div>
);

export default Home;
