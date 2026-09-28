/**
 * Página de Política de Privacidad
 * Cumple con la Ley 1581 de 2012 (Régimen General de Protección de Datos
 * Personales) y el Decreto 1377 de 2013 de Colombia.
 *
 * NOTA: Los campos marcados con [COMPLETAR] deben ser verificados y
 * diligenciados con la información legal real de la empresa (NIT,
 * domicilio, Oficial de Protección de Datos) antes de publicar.
 */

import SEO from "@/components/layout/SEO";
import { Card, CardContent } from "@/components/ui/card";

const currentYear = new Date().getFullYear();
const lastUpdated = "27 de septiembre de 2026";

const sections = [
  {
    title: "1. Responsable del Tratamiento",
    content: (
      <>
        <p>
          <strong>Logística Delfín SAS</strong>, identificada con NIT
          902.994.023-2, con domicilio en Calle 49B Sur # 37-34, Bogotá,
          Colombia, es la entidad responsable del tratamiento de los datos
          personales recolectados a través de este sitio web, de
          conformidad con la Ley 1581 de 2012, el Decreto 1377 de 2013 y
          demás normas concordantes.
        </p>
        <p>
          Canal de contacto para temas de protección de datos:{" "}
          <a href="mailto:contacto@logisticadelfin.com" className="text-primary underline">
            contacto@logisticadelfin.com
          </a>{" "}
          — teléfono +57 314 246 1933.
        </p>
      </>
    ),
  },
  {
    title: "2. Datos que Recolectamos",
    content: (
      <>
        <p>A través de nuestro formulario de contacto y cotización recolectamos:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Nombre completo.</li>
          <li>Correo electrónico.</li>
          <li>Número de teléfono / WhatsApp.</li>
          <li>Información sobre la carga a transportar (peso, dimensiones, origen y destino).</li>
        </ul>
        <p>
          No recolectamos datos sensibles (salud, datos biométricos, creencias,
          orientación política o religiosa) a través de este sitio.
        </p>
      </>
    ),
  },
  {
    title: "3. Finalidad del Tratamiento",
    content: (
      <>
        <p>Los datos personales suministrados se utilizan exclusivamente para:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Responder solicitudes de cotización y contacto comercial.</li>
          <li>Elaborar propuestas de servicios de transporte y logística.</li>
          <li>Dar cumplimiento a obligaciones contractuales y legales derivadas de la prestación del servicio.</li>
          <li>Enviar comunicaciones relacionadas con el servicio solicitado.</li>
        </ul>
        <p>No utilizamos los datos para fines distintos a los aquí descritos, ni los vendemos a terceros.</p>
      </>
    ),
  },
  {
    title: "4. Derechos del Titular (Habeas Data)",
    content: (
      <>
        <p>Como titular de los datos, usted tiene derecho a:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Conocer, actualizar y rectificar sus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informado sobre el uso dado a sus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley.</li>
          <li>Revocar la autorización y/o solicitar la supresión de sus datos, cuando no exista un deber legal o contractual que impida su eliminación.</li>
          <li>Acceder de forma gratuita a sus datos personales tratados.</li>
        </ul>
        <p>
          Para ejercer estos derechos, escriba a{" "}
          <a href="mailto:contacto@logisticadelfin.com" className="text-primary underline">
            contacto@logisticadelfin.com
          </a>{" "}
          indicando su solicitud; será atendida en los términos establecidos por la ley.
        </p>
      </>
    ),
  },
  {
    title: "5. Almacenamiento y Seguridad",
    content: (
      <p>
        La información suministrada se almacena bajo medidas técnicas,
        humanas y administrativas razonables para evitar acceso no
        autorizado, pérdida, alteración o uso indebido. El acceso a los
        datos está restringido al personal autorizado para las finalidades
        descritas en esta política.
      </p>
    ),
  },
  {
    title: "6. Cookies y Tecnologías de Rastreo",
    content: (
      <>
        <p>Este sitio utiliza los siguientes tipos de cookies:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <strong>Cookies técnicas o estrictamente necesarias:</strong>{" "}
            permiten el funcionamiento básico del sitio (navegación entre
            páginas, recordar preferencias de sesión). No requieren
            consentimiento previo y no pueden desactivarse desde el sitio.
          </li>
          <li>
            <strong>Cookies de análisis o desempeño:</strong> actualmente{" "}
            <strong>no</strong> utilizamos herramientas de analítica (como
            Google Analytics) ni de publicidad comportamental de terceros.
          </li>
        </ul>
        <p>
          Si en el futuro se incorporan cookies de análisis, publicidad o
          herramientas de terceros, se solicitará el consentimiento previo
          del usuario mediante un aviso visible en el sitio (banner de
          cookies), y esta política será actualizada para detallar el
          proveedor, la finalidad y el tiempo de vida de cada cookie
          utilizada.
        </p>
        <p>
          Usted puede configurar su navegador para bloquear o eliminar
          cookies en cualquier momento; tenga en cuenta que esto podría
          afectar algunas funcionalidades del sitio.
        </p>
      </>
    ),
  },
  {
    title: "7. Vigencia y Modificaciones",
    content: (
      <p>
        Esta política rige a partir de su fecha de publicación y podrá ser
        modificada en cualquier momento para reflejar cambios normativos o
        en nuestras prácticas de tratamiento de datos. La versión vigente
        siempre estará disponible en esta página.
      </p>
    ),
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="bg-background min-h-screen py-16">
      <SEO
        title="Política de Privacidad"
        description="Conoce cómo Logística Delfín SAS recolecta, usa y protege tus datos personales, en cumplimiento de la Ley 1581 de 2012 de Colombia."
        keywords="política de privacidad, protección de datos, habeas data, logística delfín"
      />
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary italic mb-4">
            Política de Privacidad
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

export default PrivacyPolicy;
