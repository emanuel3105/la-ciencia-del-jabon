# La Ciencia del Jabón - Landing Page

Landing page premium, moderna y responsiva para el libro/manual **"La Ciencia del Jabón"**. Este sitio web está diseñado con un tema oscuro sofisticado, animaciones de desplazamiento, un contador de urgencia de 24 horas y una estructura de conversión optimizada para vender el ebook de jabonería artesanal.

## 🚀 Características
- **Urgencia Dinámica**: Contador regresivo persistente de 24 horas (utiliza `localStorage` para recordar el tiempo del usuario).
- **Diseño Premium**: Paleta de colores oscuros con acentos lavanda y dorados, efectos de glassmorphic y diseño 100% responsivo (móvil, tablet y escritorio).
- **Sección de Errores vs. Solución**: Exposición clara de los dolores del cliente y cómo el manual lo soluciona.
- **Sección del Autor con Video**: Apartado para humanizar la marca con un espacio listo para incrustar un video demostrativo.
- **Garantía Destacada**: Diseño enfocado a disipar las dudas con una garantía incondicional de 7 días.
- **Estructura SEO y de Redes Sociales**: Configurado con etiquetas meta completas.

## 📁 Estructura del Proyecto
- `index.html`: Estructura principal en español de la landing page.
- `style.css`: Estilos visuales del sitio, paleta de colores y adaptabilidad responsiva.
- `main.js`: Lógica del contador, animaciones al hacer scroll y acordeón interactivo de preguntas frecuentes.
- `assets/ebook_mockup.png`: Mockup 3D premium generado por IA de la portada del ebook.

## 🔧 Personalización
Para vincular tu cuenta de Hotmart y recibir las comisiones, abre el archivo `index.html`, busca la línea número **318** (o busca el botón de compra) y cambia el enlace de ejemplo por tu propio Hotlink de afiliado/productor:

```html
<!-- Reemplaza este enlace por tu Hotlink de Hotmart -->
<a href="TU_ENLACE_DE_HOTMART_AQUÍ" class="btn btn-primary" ...>
```

## 🌐 Despliegue (Hosting Gratuito)
Dado que es una página estática (HTML/CSS/JS), puedes hospedarla de forma 100% gratuita una vez la tengas en GitHub usando:
- **GitHub Pages** (directamente desde el repositorio)
- **Netlify** (con conexión directa a tu repositorio de GitHub)
- **Vercel**
