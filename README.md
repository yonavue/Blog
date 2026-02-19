# Modern Corporate - Astro SSG Technical Test

Este proyecto es una solución a una prueba técnica que consiste en el desarrollo de un sitio web corporativo moderno utilizando **Astro** y una estrategia de **Generación de Sitios Estáticos (SSG)**, consumiendo datos de una API externa para los módulos de blog y tienda.

## 🚀 Tecnologías y Herramientas

- **Framework**: [Astro 5+](https://astro.build/)
- **Lenguaje**: TypeScript
- **Estilos**: Vanilla CSS con Diseño basado en Tokens (Modern UI/UX)
- **API**: Integración con Directus (panel.sanz.pe)
- **Arquitectura**: Service-Oriented Pattern

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura limpia y modular para facilitar la escalabilidad y el mantenimiento:

### 1. Capa de Servicios (`src/services/`)

Para centralizar la lógica de consumo de datos, se implementó un patrón de servicios:

- **`api.ts`**: Un fetcher genérico configurado para manejar la estructura de respuesta de Directus, inyectar la URL base desde variables de entorno y gestionar errores de red.
- **`blog.service.ts`**: Encapsula todas las peticiones relacionadas con artículos, categorías y etiquetas. Define interfaces TypeScript estrictas para garantizar la integridad de los datos.
- **`store.service.ts`**: Gestiona el catálogo de productos, marcas y categorías de la tienda.

### 2. Capa de Páginas y SSG (`src/pages/`)

Todas las rutas aprovechan la potencia de Astro para generar contenido estático:

- **Páginas Principales**: Home, Blog, Catálogo, Nosotros y Contacto.
- **Rutas Dinámicas (`[id].astro`)**: Utilizan la función `getStaticPaths` para obtener todos los identificadores de la API durante el proceso de construcción (_build time_), generando archivos HTML independientes para cada publicación y producto. Esto elimina la necesidad de llamadas a la API en el cliente y mejora drásticamente el SEO y el rendimiento.

## 🎨 Decisiones de Diseño y Enfoque

- **Minimalismo y Legibilidad**: Se optó por un diseño limpio con tipografía "Outfit", amplios espacios en blanco y una jerarquía visual clara para priorizar el contenido.
- **Premium Aesthetics**: Uso de _glassmorphism_, degradados sutiles y micro-animaciones CSS para elevar la percepción de marca.
- **UI Reutilizable**: Los componentes como `LatestPosts` y `FeaturedProducts` fueron diseñados para ser polimórficos, permitiendo su uso tanto en la Home (con límites de visualización) como en las páginas de listado completo.
- **Optimización de Recursos**: Las imágenes se procesan dinámicamente utilizando el endpoint de assets de la API, permitiendo un manejo eficiente de la carga multimedia.

## 📊 Funcionalidades Clave

- **Visualización de Métricas**: Las páginas de detalle de artículos muestran el contador de vistas (`views`) obtenido directamente de la API, integrándose de forma natural en el diseño editorial.
- **Navegación Fluida**: Implementación de Navbar y Footer globales que conectan de forma consistente todas las secciones del sitio.
- **Totalmente Responsive**: Grid adaptable que garantiza una experiencia de usuario óptima en dispositivos móviles, tablets y desktops.

## 🛠️ Instalación y Uso

1. Clonar el repositorio.
2. Crear un archivo `.env` en la raíz con la siguiente variable:
   ```env
   PUBLIC_API_BASE_URL=https://panel.sanz.pe
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Para generar la versión estática de producción:
   ```bash
   npm run build
   ```

---

Este proyecto demuestra el uso eficaz de Astro para construir aplicaciones web de alto rendimiento, seguras y optimizadas para motores de búsqueda, siguiendo las mejores prácticas de desarrollo moderno.
