# Análisis Técnico Profundo: WEB_LOGISTICA

Este documento ofrece una explicación exhaustiva de cada módulo y elemento que compone la aplicación **WEB_LOGISTICA**.

---

## 🏛️ Arquitectura de la Carpeta `src/`

### 1. 📂 `pages/` (Lógica de Vistas)

Cada archivo en esta carpeta representa una ruta completa de la aplicación.

*   **`Home.tsx` (Inicio)**:
    *   **Hero Section**: Utiliza un efecto de zoom suave (`animate-slow-zoom`) sobre una imagen de fondo con un degradado dinámico. Contiene los llamados a la acción (CTA) principales.
    *   **StatItem**: Componente interno que renderiza estadísticas (modernos vehículos, rutas 100%, etc.) con animaciones al pasar el mouse.
    *   **FeatureCard**: Tarjetas descriptivas que resaltan la Seguridad, Cumplimiento y Calidad.
    *   **Mini Services**: Un adelanto visual de los servicios para incentivar la navegación.
*   **`About.tsx` (Nosotros)**:
    *   **Historia y Trayectoria**: Presenta el logo de la empresa y un texto narrativo sobre su fundación en 2025.
    *   **Misión y Visión**: Dos bloques destacados que definen el propósito actual y las metas a 2030.
    *   **Capital Humano**: Sección con imágenes y beneficios del equipo (capacitación, puntualidad).
    *   **Valores**: Malla de iconos con los principios rectores (Seguridad, Compromiso, Precisión).
*   **`Services.tsx` (Servicios)**:
    *   **Estructura de Tarjetas**: Cada servicio se presenta en una tarjeta grande con un degradado lateral, icono destacado y descripción detallada.
    *   **Lista de Características**: Uso de `CheckCircle` para enumerar beneficios específicos de cada servicio (WMS, seguimiento 24/7, etc.).
*   **`Coverage.tsx` (Cobertura)**:
    *   **Hub Logístico**: Listado dinámico de ciudades principales como tarjetas con estados de disponibilidad.
    *   **Rutas Estratégicas**: Componente visual que detalla los trayectos clave (ej. Bogotá-Buenaventura).
    *   **Integración de Mapa**: Muestra el mapa interactivo de Colombia en un contexto mayor de información.
*   **`Gallery.tsx` (Galería)**:
    *   **Filtros Interactivos**: Utiliza el componente `Tabs` de Shadcn para filtrar fotos por categorías (Flota, Bodegas, Operaciones).
    *   **PhotoCard**: Al pasar el mouse, muestra un overlay oscuro con un icono de ojo y el título de la foto con una transición suave de escala.
*   **`Contact.tsx` (Contacto)**:
    *   **Formulario de Cotización**: Implementado con `react-hook-form` y validado con `zod`. Los campos incluyen validaciones de longitud y formato de correo.
    *   **Gestión de Estado**: Controla el estado de "enviando" (`isSubmitting`) para deshabilitar el botón y mostrar un spinner de carga.
    *   **Integración Tooltip/Mapa**: Incluye datos de contacto directos (teléfono, correo) y el mapa interactivo para ubicación visual.

---

## 🧩 Componentes y Utilidades

### 1. 📂 `components/` (BLOQUES DE CONSTRUCCIÓN)

#### 📂 `layout/`
*   **`Navbar.tsx`**: detecta el desplazamiento de la ventana (`window.scrollY`) para volverse traslúcida/difuminada al bajar. Incluye un menú lateral para móviles.
*   **`Footer.tsx`**: Organiza la información legal, enlaces rápidos y redes sociales. Utiliza un año dinámico (`new Date().getFullYear()`).
*   **`SEO.tsx`**: Un componente "invisible" que usa el hook `useEffect` para cambiar el título de la pestaña y las etiquetas meta (descripción, keywords) dinámicamente según la página.
*   **`ScrollToTop.tsx`**: Asegura que el usuario siempre comience desde arriba al cambiar de página.

#### 📂 `ui/`
Son componentes de bajo nivel extraídos de **Shadcn UI**: Botones, Tarjetas, Formularios, Diálogos, etc., con estilos accesibles.

#### `CoverageMap.tsx` (Mapa de Colombia)
*   Es un **SVG hecho a mano** que representa el contorno de Colombia.
*   **Puntos de Ciudad**: Array de objetos con coordenadas porcentuales (x, y) que posicionan marcadores sobre el mapa.
*   **Tooltip Dinámico**: Muestra detalles específicos cuando el usuario pasa el mouse sobre una ciudad.

### 2. Otros Elementos Lógicos
*   **`lib/utils.ts`**: Contiene la función `cn()`, que une clases de Tailwind de forma limpia.
*   **`hooks/use-toast.ts`**: Proporciona el método `toast()` para alertas visuales.

---

## ⚙️ Anatomía de `node_modules` (Dependencias)

La carpeta `node_modules` contiene cientos de librerías. Aquí explicamos las **principales dependencias** instaladas que dan vida a la aplicación:

### 1. Núcleo y Framework
*   **`react` & `react-dom`**: El motor principal que permite crear la interfaz basada en componentes.
*   **`vite`**: El servidor de desarrollo y compilador que hace que la app cargue instantáneamente.
*   **`typescript`**: Asegura que el código no tenga errores de tipo (ej. pasar un texto donde se espera un número).

### 2. Diseño y Estética (UI)
*   **`tailwindcss`**: Permite dar estilos usando clases directamente en el HTML (ej. `bg-blue-500`).
*   **`radix-ui` (Varios paquetes)**: Proporciona la lógica "invisible" de componentes accesibles como menús, diálogos y pestañas. Es la base de **Shadcn UI**.
*   **`lucide-react`**: La colección de iconos que ves en toda la app (camiones, mapas, teléfonos).
*   **`tailwindcss-animate`**: Bibliotecas que permiten que los elementos aparezcan con suavidad o se muevan al hacer scroll.
*   **`embla-carousel-react`**: La tecnología detrás de los carruseles de imágenes y testimonios.

### 3. Navegación y Gestión de Datos
*   **`react-router-dom`**: Permite navegar entre "Inicio", "Nosotros", "Contacto", etc., sin recargar el navegador.
*   **`@tanstack/react-query`**: Gestiona la carga de datos externos, asegurando que la información esté siempre fresca y se guarde en caché.

### 4. Formularios y Seguridad
*   **`react-hook-form`**: Hace que los formularios (como el de contacto) sean rápidos y no pesen en el rendimiento.
*   **`zod`**: Valida que los datos ingresados por el usuario sean correctos antes de enviarlos (ej. que un correo sea realmente un correo).
*   **`@hookform/resolvers`**: Conecta la validación de Zod con los formularios de React.

### 5. Utilidades Especializadas
*   **`date-fns`**: Librería líder para manejar fechas (formateo, cálculos de días).
*   **`recharts`**: Permite crear gráficos visuales si el proyecto requiere mostrar estadísticas de carga.
*   **`sonner` / `toast`**: El sistema que muestra los mensajes de "Mensaje enviado exitosamente" en la esquina de la pantalla.
*   **`clsx` & `tailwind-merge`**: Herramientas que ayudan a los programadores a combinar estilos de forma inteligente sin que se rompan.

### 6. Herramientas de Desarrollo (DevTools)
*   **`eslint`**: Un "corrector ortográfico" para código que avisa sobre malas prácticas.
*   **`autoprefixer` & `postcss`**: Aseguran que los estilos CSS funcionen en todos los navegadores (Chrome, Safari, Firefox).
*   **`lovable-tagger`**: Una herramienta específica para conectar el código con editores visuales modernos.

---

*Documento actualizado con glosario de dependencias el 20 de marzo de 2026.*
