/**
 * Página de Términos y Condiciones
 * Regula el uso del sitio web y las condiciones generales de solicitud
 * de cotización de servicios de transporte y logística.
 *
 * NOTA: Los campos marcados con [COMPLETAR] deben ser verificados y
 * diligenciados con la información legal real de la empresa (NIT,
 * domicilio) antes de publicar.
 */

import SEO from "@/components/layout/SEO";
import { Card, CardContent } from "@/components/ui/card";

const currentYear = new Date().getFullYear();
const lastUpdated = "27 de septiembre de 2026";

const sections = [
  {
    title: "1. Aceptación de los Términos",
    content: (
      <p>
        El acceso y uso de este sitio web, propiedad de{" "}
        <strong>Logística Delfín SAS</strong> (NIT 902.994.023-2), con
        domicilio en Calle 49B Sur # 37-34, Bogotá, Colombia, implica la
        aceptación plena de los presentes Términos y Condiciones. Si no está
        de acuerdo con ellos, le solicitamos abstenerse de utilizar el sitio.
      </p>
    ),
  },
  {
    title: "2. Objeto del Sitio Web",
    content: (
      <p>
        Este sitio tiene como finalidad informar sobre los servicios de
        transporte de carga, almacenamiento y logística empresarial
        ofrecidos por Logística Delfín SAS, así como permitir a los
        usuarios solicitar cotizaciones a través del formulario de
        contacto. El sitio no constituye una plataforma de contratación
        automática ni de pago en línea.
      </p>
    ),
  },
  {
    title: "3. Naturaleza de las Cotizaciones",
    content: (
      <p>
        La información enviada a través del formulario de contacto
        constituye una solicitud de cotización, no una orden de servicio
        vinculante. Las condiciones comerciales definitivas (tarifas,
        tiempos de entrega, cobertura y demás términos del transporte) se
        formalizarán mediante comunicación directa y, en su caso, un
        contrato o documento de transporte independiente entre las partes.
      </p>
    ),
  },
  {
    title: "4. Uso Adecuado del Sitio",
    content: (
      <>
        <p>El usuario se compromete a:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Suministrar información veraz y actualizada en los formularios.</li>
          <li>No utilizar el sitio con fines fraudulentos, ilícitos o contrarios a la buena fe.</li>
          <li>No intentar vulnerar la seguridad o el funcionamiento del sitio web.</li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Propiedad Intelectual",
    content: (
      <p>
        Los textos, logotipos, imágenes, gráficos y demás contenidos
        publicados en este sitio son propiedad de Logística Delfín SAS o
        de sus licenciantes, y están protegidos por las normas de
        propiedad intelectual vigentes en Colombia. Queda prohibida su
        reproducción total o parcial sin autorización previa y escrita.
      </p>
    ),
  },
  {
    title: "6. Enlaces a Terceros",
    content: (
      <p>
        Este sitio puede contener enlaces a redes sociales o sitios de
        terceros. Logística Delfín SAS no se hace responsable por el
        contenido, políticas o prácticas de dichos sitios externos.
      </p>
    ),
  },
  {
    title: "7. Limitación de Responsabilidad",
    content: (
      <p>
        Logística Delfín SAS realiza esfuerzos razonables para mantener la
        información del sitio actualizada y disponible, pero no garantiza
        la ausencia de interrupciones o errores. El uso del sitio es
        responsabilidad exclusiva del usuario.
      </p>
    ),
  },
  {
    title: "8. Protección de Datos Personales",
    content: (
      <p>
        El tratamiento de los datos personales suministrados a través de
        este sitio se rige por nuestra{" "}
        <a href="/politica-de-privacidad" className="text-primary underline">
          Política de Privacidad
        </a>
        , elaborada conforme a la Ley 1581 de 2012 de Colombia.
      </p>
    ),
  },
  {
    title: "9. Legislación Aplicable y Jurisdicción",
    content: (
      <p>
        Los presentes Términos y Condiciones se rigen por las leyes de la
        República de Colombia. Cualquier controversia derivada de su
        interpretación o cumplimiento será sometida a los jueces
        competentes de la ciudad de Bogotá D.C., Colombia.
      </p>
    ),
  },
  {
    title: "10. Modificaciones",
    content: (
      <p>
        Logística Delfín SAS podrá modificar estos Términos y Condiciones
        en cualquier momento. Las modificaciones entrarán en vigor desde
        su publicación en esta misma página.
      </p>
    ),
  },
];

const TermsConditions = () => {
  return (
    <div className="bg-background min-h-screen py-16">
      <SEO
        title="Términos y Condiciones"
        description="Conoce los términos y condiciones de uso del sitio web y de solicitud de cotización de Logística Delfín SAS."
        keywords="términos y condiciones, condiciones de uso, logística delfín"
      />
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary italic mb-4">
            Términos y Condiciones
          </h1>
          <p className="text-muted-foreground">Última actualización: {lastUpdated}</p>
        </div>

        <Card className="border-0 shadow-lg rounded-3xl">
          <CardContent className="p-8 md:p-12 space-y-10">
            {sections.map((section) => (
              <div key={section.title} className="space-y-3">
                <h2 className="text-xl font-bold text-primary">{section.title}</h2>
                <div className="text-muted-foreground leading-relaxed space-y-3">
                  {section.content}
                </div>
              </div>
            ))}

            <p className="text-sm text-muted-foreground pt-6 border-t">
              © {currentYear} Logística Delfín SAS. Todos los derechos reservados.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TermsConditions;
