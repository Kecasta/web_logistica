/**
 * Página de Contacto de Logística Delfín SAS
 * Incluye formulario de cotización, mapa y datos de contacto
 * Utiliza validaciones y sistema de notificaciones (Toasts)
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, Loader2, MessageSquare, Navigation } from "lucide-react";
import SEO from "@/components/layout/SEO";
import CoverageMap from "@/components/CoverageMap";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

// Esquema de validación para el formulario
const formSchema = z.object({
  fullName: z.string().min(3, { message: "El nombre es demasiado corto" }),
  email: z.string().email({ message: "Correo electrónico inválido" }),
  phone: z.string().min(7, { message: "Número de teléfono inválido" }),
  subject: z.string().min(5, { message: "Indica un asunto" }),
  message: z.string().min(10, { message: "El mensaje debe ser más largo" }),
});

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Inicialización del formulario con hook-form y zod
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  // Manejador de envío del formulario
  // NOTA: envío temporal vía EmailJS mientras no existe el backend propio de
  // Leads (módulo en la app Logística Delfín). Ver plan de fases del proyecto.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: values.fullName,
          from_email: values.email,
          phone: values.phone,
          subject: values.subject,
          message: values.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );

      toast({
        title: "Mensaje Enviado",
        description: "Gracias por contactarnos. Un asesor te responderá pronto.",
        variant: "default",
      });

      form.reset();
    } catch (error) {
      console.error("Error al enviar el formulario de contacto:", error);
      toast({
        title: "No se pudo enviar tu mensaje",
        description: "Intenta de nuevo en unos minutos o escríbenos directamente a contacto@logisticadelfin.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-background min-h-screen py-12">
      <SEO 
        title="Contacto y Cotización" 
        description="¿Listo para optimizar tu cadena de suministro? Contáctanos para recibir una propuesta personalizada de transporte nacional y almacenamiento."
        keywords="cotizar transporte de carga, contacto logística delfín, teléfono logística colombia, enviar mercancía segura"
      />
      <div className="container mx-auto px-4">
        {/* Header de contacto */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-primary italic">Conectemos tu Futuro</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Nuestro equipo de consultores logísticos está listo para diseñar la solución que tu empresa necesita. Solicita una cotización hoy y experimenta la verdadera eficiencia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Información de Contacto */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary mb-8">Información Directa</h2>
            
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Llámanos</h3>
                  <p className="text-muted-foreground">+57 314 246 1933</p>
                  <p className="text-muted-foreground">+57 322 425 69 81</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Escríbenos</h3>
                  <p className="text-muted-foreground">contacto@logisticadelfin.com</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Ubicación</h3>
                  <p className="text-muted-foreground">Colombia - Cobertura Nacional</p>
                  <p className="text-xs text-muted-foreground mt-1 italic">Operaciones principales en Bogotá, Medellín y Cali.</p>
                </div>
              </CardContent>
            </Card>

            {/* Mapa Interactivo Localizado */}
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white mt-10 animate-fade-in group">
              <CoverageMap />
            </div>
          </div>

          {/* Formulario de Contacto/Cotización */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-2xl rounded-[2rem] overflow-hidden">
              <div className="bg-gradient-hero p-8 text-primary-foreground">
                <h2 className="text-2xl font-bold">Solicitud de Cotización</h2>
                <p className="opacity-80">Completa el formulario y te enviaremos una propuesta personalizada.</p>
              </div>
              <CardContent className="p-8 md:p-12">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Nombre Completo</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej. Juan Pérez" className="bg-muted/50 border-0 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Correo Electrónico</FormLabel>
                            <FormControl>
                              <Input placeholder="juan@empresa.com" className="bg-muted/50 border-0 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Teléfono / WhatsApp</FormLabel>
                            <FormControl>
                              <Input placeholder="300 123 4567" className="bg-muted/50 border-0 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Tema de Interés</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej. Cotización Bogotá-Cali" className="bg-muted/50 border-0 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Detalles de tu carga / Mensaje</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe peso, dimensiones, origen y destino..." 
                              className="bg-muted/50 border-0 min-h-[150px] resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.01] transition-all"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Procesando...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Enviar Solicitud
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
