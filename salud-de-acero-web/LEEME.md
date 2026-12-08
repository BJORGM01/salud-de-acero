# Salud de Acero · sitio web

Landing page del gimnasio Salud de Acero (Fresnillo, Zac.). Hecha el 8 de diciembre de 2026 con la dirección de arte "Pulso de Acero".

## Qué hay en la carpeta

```
index.html        la página completa (9 secciones, cada una entre comentarios INICIO / FIN)
css/estilos.css   todos los estilos; los colores y medidas están al inicio, en :root
js/main.js        WhatsApp, horario en vivo, menú, barra del celular y animaciones
img/              fotos en WebP, logo, favicon, apple-touch-icon y og-imagen.jpg (para compartir)
fonts/            Anton, Michroma y Barlow (archivos propios, no dependen de Google)
vendor/           GSAP 3.13.0 (con ScrollTrigger y SplitText) y Lenis 1.3.11, versiones fijas
```

## Cómo publicarlo

1. **Netlify Drop:** inicia sesión en netlify.com (cuenta gratuita) y arrastra la carpeta completa a app.netlify.com/drop. Sin sesión iniciada, el enlace queda con contraseña temporal y se borra.
2. **Hosting propio:** sube todo el contenido de la carpeta a la raíz del dominio o del subdominio.
3. Cuando tengan dominio, cambia `https://saluddeacero.com/` por el real en `index.html`: aparece en `canonical`, en `og:url`, en `og:image` y en el bloque de datos estructurados (JSON-LD). Si no se cambia, la vista previa al compartir el enlace por WhatsApp o Facebook no mostrará la imagen.
4. Cada vez que edites `estilos.css` o `main.js`, cambia el `?v=20261208a` en `index.html` por otra fecha o letra, para que los navegadores no muestren la versión anterior guardada en caché (copia vieja que el navegador guarda para cargar más rápido).

## Qué editar fácil

| Quiero cambiar | Dónde |
|---|---|
| Número de WhatsApp | `js/main.js`, constante `WA` (solo dígitos, con 52) y los `href` de respaldo en `index.html` |
| Texto de cada mensaje de WhatsApp | atributo `data-wa` de cada botón en `index.html` |
| Horario | `js/main.js`, objeto `HORARIO` (aviso en vivo) **y** la lista de la sección Horario **y** el JSON-LD en `index.html` |
| Precios | sección Precios y Escuela de Acero en `index.html`; "$500" también está en la portada y en Preguntas |
| Fotos | reemplaza el archivo en `img/` con el mismo nombre, cuadrado, de 900 px y menos de 200 KB |
| Calificación de Google | portada (4.6 y 119 reseñas), sección Reseñas y JSON-LD; actualiza también la fecha |

## Dirección de arte aprobada (valores técnicos)

- **Colores:** azul noche `#1A1D3C` (fondo), azul profundo `#14162E` (derivado), azul acero `#22316C`, centro de luz `#2B3F86` (derivado), rojo pulso `#B51F28` (botones y trazos), rojo presionado `#9A1A22`, rojo claro `#FF6B70` (solo letras rojas sobre azul, derivado), blanco, gris acero `#AEB5D3` (derivado).
- **Contrastes:** blanco sobre rojo 6.6:1 · rojo claro sobre azul noche 5.9:1 · gris acero sobre azul noche 8.1:1 · rojo oscuro sobre blanco 8.3:1. Todos pasan AA (el mínimo de legibilidad recomendado). El rojo del logo sobre azul noche da 2.5:1, por eso no se usa en letras pequeñas.
- **Letras:** Anton (titulares y precios), Michroma (etiquetas, como el lema del logo), Barlow 400/500/600 (textos).
- **Forma:** radios de 6, 10 y 16 px.
- **Movimiento:** personalidad enérgica y precisa. Entradas con `expo.out` (CSS `cubic-bezier(.16,1,.3,1)`), 0.9 s, recorrido de 56 px, escalonado de 0.06 s. Cortinas y trazos con `power3.inOut` (`cubic-bezier(.76,0,.24,1)`). Piezas pequeñas con `back.out(1.8)`. Scroll suave con Lenis, lerp 0.1 (solo con rueda o trackpad; en celular el scroll es el normal).
- **Firma (unos 2.5 s, se salta con un toque o Esc):** el aro rojo se traza (0–1.1 s), el titular sube por líneas (0.15 s), la escalera se abre desde el centro del anillo (0.55 s), la línea de pulso corre del anillo al botón (1.05 s), el botón aparece (1.85 s) y late una vez (2.3 s). La línea se calcula con la posición real del botón: recta en escritorio, en escalón en celular.
- **Rima de la firma:** el aro se vuelve a trazar alrededor del 4.6 en Reseñas, el pulso separa secciones y aparece en la Escuela de Acero, y el botón de Ubicación late igual que el de la portada.
- **Sin JavaScript o con "Reducir movimiento":** todo se ve completo y quieto; el menú, el horario en vivo, la barra y WhatsApp siguen funcionando.

## De dónde salió cada dato

| Dato | Fuente | Fecha |
|---|---|---|
| Dirección, teléfono, coordenadas | Ficha de Google Maps enviada por Aether | 8 dic 2026 |
| 4.6 y 119 reseñas, y las 3 reseñas | Google Maps; el gym aceptó mostrarlas | 8 dic 2026 |
| WhatsApp 493 949 0763 | Confirmado por Aether | 8 dic 2026 |
| Horario L–V 6–23, sáb 7–15, dom 10–14 | Aether | 8 dic 2026 |
| Visita $250; semana, quincena y mensualidad "desde" | Aether | 8 dic 2026 |
| Inscripción con costo y descuento a estudiantes (se preguntan por WhatsApp) | Aether | 8 dic 2026 |
| Escuela de Acero: $200 / $600 y horarios; categorías por WhatsApp | Aether | 8 dic 2026 |
| Asesoría en piso | Confirmada por Aether | 8 dic 2026 |
| Logo, colores y fotos | Logo y Facebook del gym, enviados por Aether | 8 dic 2026 |

## Por validar (decisiones que tomé)

1. Agregué tonos derivados de sus colores: azul profundo, centro de luz, rojo claro para letras y gris acero.
2. En el menú va el logo sin el lema (a ese tamaño el lema no se lee); el logo completo está en Ubicación.
3. Tipografías Anton, Michroma y Barlow, elegidas para parecerse a las letras del logo.
4. Titular "Entrena con pulso de acero" y botón "Pregunta por tu visita" (no se eligió otro titular).
5. Agrupé el equipo en 5 zonas y escribí sus descripciones a partir de las fotos (marcas de máquinas no se mencionan).
6. "Siete días", "quince días" y "treinta días de acceso" para semana, quincena y mensualidad: lo deduje del nombre del plan.
7. La mensualidad va destacada como "El más elegido". Si no es la más vendida, cambia la etiqueta por "Recomendado".
8. A cada mensaje de WhatsApp le agregué al final de qué parte de la página viene, por ejemplo "(desde Precios)", para que el gym sepa qué botón usaron. Se puede quitar en los `data-wa`.
9. Aviso en vivo de abierto/cerrado con la hora de la Ciudad de México (Fresnillo usa la misma). No considera días festivos.
10. Texto de la portada: "Pesas, máquinas, cardio y zona funcional, con asesoría en piso".
11. La página no tiene formulario: todos los botones abren WhatsApp con su mensaje.

## Pendientes

- Dominio propio y cambiar las URL de `og:` y `canonical` (paso 3 de publicación).
- Costo de inscripción: hoy dice "pregúntalo por WhatsApp". Si quieren mostrarlo, va en Precios y en Preguntas.
- Si hay días festivos con otro horario, el aviso en vivo no lo sabe.
- Fotos de personas entrenando (con permiso) y de la cancha o clase de la Escuela de Acero: hoy esa sección no tiene foto.
- Revisar cada cierto tiempo la calificación y el número de reseñas de Google y actualizar la fecha.
- QR al dominio cuando esté publicado.
