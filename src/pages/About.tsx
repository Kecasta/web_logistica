/**
 * Página "Nosotros" de Logística Delfín SAS
 * Presenta la historia, misión, visión y valores de la empresa
 * Incluye secciones informativas con diseño limpio y profesional
 */

import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ShieldCheck, Target, Eye } from "lucide-react";
import SEO from "@/components/layout/SEO";
import logoImage from "@/assets/logo-delfin.png";
import equipoHumano from "@/assets/equipo_humano.png";

const About = () => {
  // Valores corporativos de la empresa
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: "Seguridad",
      description: "Protegemos tu mercancía como si fuera nuestra.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-accent" />,
      title: "Compromiso",
      description: "Estamos dedicados a cumplir con tus plazos y expectativas.",
    },
    {
      icon: <Target className="w-8 h-8 text-accent" />,
      title: "Precisión",
      description: "Cuidamos cada detalle de la operación logística.",
    },
  ];

  return (
    <div className="bg-background">
      <SEO 
        title="Sobre Nosotros" 
        description="Conoce la historia y los valores de Logística Delfín SAS. Una empresa joven y dinámica fundada en 2025 para liderar el transporte de carga nacional en Colombia."
        keywords="quienes somos logística, historia logística delfín, fundación 2025, logística moderna colombia"
      />

      {/* Hero Section simple */}
      <section className="bg-gradient-hero text-primary-foreground py-20 pb-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre Nosotros</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Desde 2025 transformando la cadena de suministro en Colombia con soluciones logísticas de clase mundial.
          </p>
        </div>
        {/* Decoración abstracta */}
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      </section>

      {/* Historia & Logo */}
      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4">
          <Card className="max-w-5xl mx-auto border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-muted p-12 flex flex-col items-center justify-center text-center space-y-4">
                  <img src={logoImage} alt="Logística Delfín SAS" className="w-48 h-48 object-contain mb-4 drop-shadow-lg" />
                  <h3 className="text-2xl font-bold text-primary italic">"Movemos tu futuro"</h3>
                </div>
                <div className="p-12 flex flex-col justify-center bg-card">
                  <h2 className="text-3xl font-bold mb-6 text-primary">Nuestra Trayectoria</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    Logística Delfín SAS nació en octubre de 2025 con el propósito de revolucionar el transporte de carga en Colombia, integrando tecnología y seguridad para ofrecer una experiencia logística sin precedentes.
                  </p>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    A pesar de nuestra reciente fundación, nos proyectamos rápidamente como un referente regional, operando rutas estratégicas y brindando soluciones digitales a empresas que buscan un aliado tecnológico en su logística.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-card p-10 rounded-2xl shadow-lg border-l-4 border-primary/20">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-primary">Misión</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Brindamos soluciones integrales de transporte y logística nacional con los más altos estándares de seguridad y puntualidad. Impulsamos la competitividad de nuestros clientes conectando sus productos con el mercado nacional de manera estratégica y eficiente.
              </p>
            </div>
            <div className="bg-card p-10 rounded-2xl shadow-lg border-l-4 border-accent/20">
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-primary">Visión</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Para el 2030, seremos el referente tecnológico y operativo en la logística de carga pesada en Colombia. Nos destacaremos por nuestra innovación digital, una flota de vanguardia y la excelencia humana que garantiza una experiencia de cliente superior.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipo Humano */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
            <div className="lg:w-1/2 space-y-8 animate-fade-right">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary italic leading-tight">
                Nuestro Capital Humano
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                En Logística Delfín SAS, entendemos que la tecnología es el motor, pero la excelencia la define nuestra gente. Contamos con un equipo interdisciplinario apasionado por la logística.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-6 bg-card p-6 rounded-2xl shadow-sm border border-primary/5 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="text-primary w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary">Capacitación Continua</h4>
                    <p className="text-muted-foreground">Entrenamientos constantes en seguridad vial y eficiencia operativa.</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 bg-card p-6 rounded-2xl shadow-sm border border-accent/5 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="text-accent w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary">Cultura de Puntualidad</h4>
                    <p className="text-muted-foreground">Compromiso innegociable con el tiempo y las necesidades de nuestros clientes.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative animate-fade-left">
              <div className="relative group">
                <div className="absolute -inset-4 bg-accent/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src={equipoHumano} 
                  alt="Equipo Logística Delfín SAS" 
                  className="relative rounded-[2.5rem] shadow-2xl border-4 border-white object-cover w-full h-[500px] transform transition-transform duration-700 group-hover:scale-[1.02]" 
                />
                <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground px-10 py-6 rounded-3xl shadow-2xl z-20 hidden md:block">
                  <span className="block text-2xl font-black italic">Gente que mueve</span>
                  <span className="block text-accent font-bold text-lg">Tu Futuro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 text-primary">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((val, idx) => (
              <div key={idx} className="p-8 group hover:bg-muted/50 rounded-2xl transition-all duration-300">
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-300">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-muted-foreground">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
