# Juve — Portfolio web · Brief para construirla

Paquete con todo lo necesario para construir la web personal de **Marc Juvanteny (Juve)**, Frontend & AI Engineer.

- `reference/index.html` es el prototipo aprobado. Ábrelo en el navegador: es la referencia visual y de comportamiento.
- Este documento explica qué hay que construir y por qué.
- `content.json` contiene todos los datos (proyectos, textos, enlaces, imágenes) listos para usar.

---

## 0. Contenido del paquete

```
BRIEF.md                 ← este documento
content.json             ← datos estructurados: persona, contacto, proyectos propios, proyectos de Arkham
reference/               ← prototipo funcional (index.html + img/). Fuente de verdad del diseño
assets/img/              ← imágenes optimizadas (JPG, máx. 1600 px) que usa la web
assets/fonts/ANKISH-V2.otf  ← tipografía display (revisar licencia antes de publicar)
assets/originals/        ← originales: fotos de Arkham por proyecto, foto personal,
                           thumbnails de los proyectos propios y referencias visuales
```

---

## 1. Quién es Juve (contexto)

- **Nombre:** Marc Juvanteny. Todo el mundo le llama **Juve**.
- **Título:** **Frontend & AI Engineer**. Usar exactamente este título en toda la web.
- **Perfil:** cubre el proceso completo, de la idea al producto: diseño, desarrollo frontend con IA y saber contarlo.
  - 2 años como diseñador web/app para clientes reales en la agencia **Arkham** (Catalunya, 2024–2025).
  - Producción y montaje audiovisual para **3Cat** (televisión pública catalana).
  - Formación **AI Engineering en 4Geeks**.
  - Una etapa en **Australia** (se menciona en una línea, como experiencia internacional).
- **Stack:** React · Next.js · Supabase · OpenAI / Anthropic APIs · Vercel. TrackFlow añade TypeScript, LangGraph, Qdrant y FastAPI.
- **Objetivo de la web:** que un reclutador de una empresa de producto con IA entienda en segundos quién es, vea proyectos reales y le escriba.
- **Idioma:** inglés primero. Catalán y castellano después (de momento CA/ES salen en el menú pero no funcionan).

**Contacto:**
- Email: Marc7253@gmail.com
- Teléfono: +34 635 164 057
- LinkedIn: https://www.linkedin.com/in/marc-juvanteny/
- GitHub: https://github.com/MarcJuvanteny
- CV: pendiente

---

## 2. Identidad visual

| Token | Valor |
|---|---|
| Negro (fondo principal) | `#000000` |
| Verde/amarillo ácido (acento) | `#C6F432` |
| Blanco roto (sección Arkham) | `#F4F4F1` |
| Gris texto secundario | `#8A8A8A` / `#9A9A9A` |
| Display | **Ankish** (`assets/fonts/ANKISH-V2.otf`): titulares, siempre en mayúsculas por diseño de la fuente |
| Texto | system-ui / **Roboto** |
| Etiquetas | **Roboto Mono**, 12 px, mayúsculas, letter-spacing .16em |

**Reglas:**
- Todo plano: sin 3D y sin degradados de color.
- El único "degradado" permitido es el de **píxeles / dither**: puntos de densidad variable, que viene del banner de LinkedIn.
- Mucho negro y aire. Los bloques de texto van compactos (etiqueta pegada al titular y texto pegado debajo), como un solo elemento compositivo.
- La fuente Ankish no tiene "ò": usar "Cronica" en titulares o renderizar ese nombre en otra fuente.

---

## 3. Estructura y comportamiento, sección a sección

### 3.1 Intro (preloader, ~5 s; se salta con clic o tecla)
1. Pantalla negra.
2. **"Good to see you!"**, en blanco, centrado, pequeño y elegante (`clamp(26px,3.6vw,56px)`). Aparece y desaparece con una **máscara de cuadrados negros de 5 px**: el texto es texto normal y los cuadrados lo destapan y lo vuelven a tapar en orden aleatorio, con un ligero sesgo de izquierda a derecha.
3. **"Come in."** en verde, con el mismo efecto.
4. La intro se desvanece y arranca el hero.

Con `prefers-reduced-motion` no hay intro.

### 3.2 Hero
- Lleva, en un solo bloque compacto:
  - **"I'M JUVE"** muy grande (`min(25vw, 42vh)`);
  - debajo, *"Marc Juvanteny on paper. Juve everywhere else."*;
  - y en gris mono *"Frontend & AI Engineer"*.
- "I'm" está en blanco. **JUVE no es texto visible:** es un canvas con efecto **dither**. Referencia: `assets/originals/ref-dither-effect.png`.
  - Rejilla de puntos de unos 3 px con dither ordenado (Bayer 4×4) y un ligero parpadeo animado.
  - Núcleo denso que sigue la forma de la tipografía. Borde que se degrada hacia fuera en puntos cada vez más pequeños y separados.
  - El halo es irregular (ruido de baja frecuencia) y nunca se corta en rectángulo: hay que dejar margen amplio y desvanecerlo antes del borde.
- **Comportamiento:**
  - Al cargar, JUVE aparece entero, se mantiene un momento y se funde a negro.
  - Después solo se ve donde el ratón pasa: lo pintado **se queda pintado**.
  - En dispositivos táctiles se queda siempre visible.
- **Alineación:**
  - JUVE comparte la línea base exacta de "I'm".
  - "I'm" se desplaza a la izquierda lo que mide el side bearing de la "I", para alinearse con el texto de debajo.
- **Entrada:** "I'm" sube desde una máscara de línea y luego aparecen las dos líneas inferiores y el menú.
- **Scroll de salida:** JUVE se enciende entero, los puntos salen disparados (explosión) y se desvanecen. El bloque sube en parallax y se funde.

### 3.3 Design. Build. Tell.
- Fondo negro. Bloque compacto alineado a la izquierda:
  - etiqueta *01 — About · the process*;
  - **DESIGN. / BUILD. / TELL.**, apilado y en verde;
  - texto corto en blanco: *"I design the interface, build it with React and Next.js, wire AI into it, and tell the story of what I made."*;
  - en gris: *Catalonia → Australia → Remote · AI Engineering · 4Geeks*.
- **Entrada ligada al scroll:** el texto se destapa con la misma máscara de cuadrados de 6 px que la intro.
- La sección es `sticky` y la siguiente sube por encima.

### 3.4 About (pantalla verde que sube por encima)
- Fondo `#C6F432`, esquinas superiores redondeadas y texto negro.
- Etiqueta *About me* y titular **"The person behind the process."**
- **Foto** (`assets/img/marc-duo.jpg`): duotono negro + verde, de forma que el fondo blanco se funde con el verde de la sección. Al pasar el ratón hace crossfade a `marc.jpg` (color real).
- **Texto:**
  - *I started as a designer in Catalonia: two years designing web and apps for real clients at Arkham, plus audiovisual work that aired on Catalan TV and podcasts for 3CAT, from script to delivery.*
  - *Then Australia: the other side of the world, all in English. Now I build. AI Engineering at 4Geeks, and products with React, Next.js, Supabase and the OpenAI and Anthropic APIs.*
  - ***One person. The whole process.***

### 3.5 Selected work (proyectos propios)
- Titular **"Selected work"**, con "work" en verde.
- Grid de 3 tarjetas. Referencia de layout: miguelrecio.es.
- **Cada tarjeta:**
  - imagen con proporción 1200/627;
  - etiqueta blanca arriba a la izquierda;
  - nombre en sans semibold;
  - línea mono gris;
  - botón circular con flecha.
- **Efecto:** la imagen se ve en **blanco y negro** (se usa el archivo `-bw.jpg`, no un filtro, para que funcione en todos los navegadores). Donde pasa el ratón, unas celdas de 16 px recuperan el color y luego se apagan despacio.
- **Datos** en `content.json → ownProjects`:
  - **SeJus** → https://sejusedu.com
  - **TrackFlow** → enlace pendiente
  - **La Carmanyola** → enlace pendiente

### 3.6 At Arkham (proyectos donde trabajó)
- Fondo blanco roto y texto negro. Titular **"At Arkham"**, con "Arkham" sobre una franja verde.
- **Lista de nombres enormes** en Ankish gris. Cada fila lleva:
  - el año;
  - el nombre;
  - una caja de etiqueta;
  - una descripción mono a la derecha;
  - una flecha.
- **Hover:**
  - la fila se pinta de verde y el nombre pasa a negro;
  - una imagen flotante sigue al cursor;
  - la imagen se muestra **sin recortar**: el ancho es fijo y la altura sale de la proporción de cada imagen.
- **Clic:** abre un **popup**, no una página. Contiene:
  - la portada sin recortar;
  - etiqueta y año;
  - el nombre;
  - *The project*, un párrafo atractivo sobre de qué va;
  - *My part*, qué hizo Juve;
  - el botón **"Visit the project ↗"**, que abre el enlace en una pestaña nueva.
- El popup se cierra con ✕, con clic fuera o con Escape.
- **Datos:** todos los textos, enlaces, portadas y galerías están en `content.json → arkham`.

| Proyecto | Enlace | Portada |
|---|---|---|
| Sensecues | https://sensecues.cat/ | `sensecues-5.jpg` (manos haciendo un corazón, #GreenTicketing) |
| Pescadors del Cap de Creus | https://pescadorsdelcapdecreus.cat/ | `pescadors-1.jpg` |
| Tres Vides | https://www.3cat.cat/3cat/tres-vides/ | `tresvides-2.jpg` (logo neón) |
| Cors, una crònica de Clavé | https://www.3cat.cat/3cat/cors-una-cronica-de-clave/ | `cors-1.jpg` |
| Sala 113 | https://www.3cat.cat/3cat/sala-113/ | `sala113-1.jpg` (banner con logo) |
| Gran | https://www.3cat.cat/3cat/gran/ | `gran-1.jpg` |

### 3.7 Pregunta final (contacto)
- Etiqueta *Last question · Open to Frontend & AI Engineer roles*.
- Titular **"So… want to work with me?"**, con "work with me?" en verde.
- **Juego Write me / No:**
  - Cada clic en **No** deshace el botón en píxeles, lo encoge (×0,72) y cambia su texto: *No → Sure? → Really? → Come on… → ok :( → ·*.
  - **Write me** crece (+30 %) y también cambia: *Write me → Write me! → Just write me → Go on, write me → WRITE ME*.
- **Write me** abre un modal verde con:
  - *Good choice · Let's talk.*;
  - el email clicable (mailto);
  - el teléfono clicable (tel);
  - un botón *Copy email*;
  - LinkedIn y GitHub;
  - y *"Write to Marc. Or Juve. Both answer."*
- Debajo del juego, una línea mono con email · LinkedIn · GitHub.
- **Footer:** *© 2026 Marc Juvanteny · Juve · Frontend & AI Engineer* y *Designed & built by me*.

### 3.8 Menú
- Fijo arriba. Contiene:
  - el logo JUVE;
  - Work, About y Contact;
  - un punto verde con *Open to work*;
  - EN · CA · ES.
- Cambia a texto negro sobre las secciones claras (About y Arkham).

---

## 4. Requisitos técnicos

- **Stack recomendado:** Next.js (App Router) + TypeScript + Tailwind, con despliegue en **Vercel**.
  - Los efectos de canvas (dither de JUVE, máscaras de píxeles, tarjetas B/N → color) van como componentes cliente.
  - Hay que reconstruir los canvas en `resize` y cuando cargan las fuentes.
- **Fuentes:** cargar Ankish con `next/font/local` (`display: block`) para que JUVE se mida con la fuente real.
- **Accesibilidad:**
  - `prefers-reduced-motion` desactiva la intro y las animaciones;
  - los botones son reales y se controlan con teclado;
  - los modales atrapan el foco, se cierran con Escape y devuelven el foco al elemento anterior;
  - el texto alternativo de las imágenes está en `content.json`;
  - `aria-label="Juve"` en el hueco del nombre.
- **Rendimiento:**
  - imágenes con `next/image`;
  - dibujar el canvas solo cuando está en pantalla;
  - DPR limitado a 2.
- **SEO:**
  - título *Juve — Marc Juvanteny · Frontend & AI Engineer*;
  - meta description: *Marc Juvanteny (Juve), Frontend & AI Engineer. Design, React, Next.js and AI products, from idea to launch.*;
  - imagen Open Graph: usar el banner de LinkedIn.
- **i18n:** estructurar los textos para EN / CA / ES desde el principio; publicar primero solo EN.

---

## 5. Pendiente

- [ ] Enlaces de **TrackFlow** y **La Carmanyola** (demo y/o GitHub).
- [ ] Nombre del ilustrador de **Cors**: en `content.json` aparece como `[name]`.
- [ ] Confirmar las descripciones de **Tres Vides** y **Gran**: están deducidas de las imágenes.
- [ ] **CV** en PDF, con botón en el modal de contacto.
- [ ] Traducciones **CA / ES**, o quitar los botones del menú hasta tenerlas.
- [ ] Revisar la **licencia de Ankish** para uso web.
- [ ] Dominio: `marcjuvanteny.vercel.app` gratis, o `marcjuvanteny.com` (~10–15 €/año) conectado a Vercel.
