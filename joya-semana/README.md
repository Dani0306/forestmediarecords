# Joya de la semana: carpeta de entrada

Aquí van los archivos de **"La joya oculta de esta semana"**, la canción que sale cada **jueves** en la segunda sección del sitio. Nada de esta carpeta se publica tal cual: Claude la procesa y deja en `public/joya/<viernes>/` las versiones que usa la web.

## Qué poner aquí

| Archivo | Nombre | Formato |
| --- | --- | --- |
| La portada | `portada` + extensión | JPG, PNG o WebP, cuadrada, mínimo 640 × 640 px |
| El fragmento | `fragmento` + extensión | MP3, WAV o M4A, unos 30 segundos |

¿No tienes el fragmento cortado? Pon la canción completa como `cancion` (MP3, WAV o M4A) y di en qué segundo empieza la mejor parte: Claude corta los 30 s.

## Lo que también hace falta (díselo a Claude en el chat)

- Artista: Lentino, RS el Italiano o Leykan
- Título, como aparece en Spotify
- Enlace de Spotify y de YouTube (si no está en Spotify, solo YouTube: ese enlace pasa a ser el botón principal)
- Año y si es explícita (opcional)
- Una frase de por qué es la joya, en español e inglés (opcional; si no la das, no se inventa)
- El jueves en que sale

## Después

Pídele a Claude: **"procesa la joya de la semana"**. Convierte la portada a WebP de 640 px, deja el fragmento en MP3 de ~30 s con entrada y salida suaves (128 kbps), copia la portada en JPEG a `assets/story/cover.jpg` (con su jueves en `cover.json`) para la imagen de historia de Instagram, actualiza `data/joyaOculta.ts` y te enseña cómo queda antes de publicar.

Los archivos que pongas aquí no se suben a git ni a Vercel; solo este README.

---

**EN:** drop the week's cover (`portada.*`, square, ≥640 px) and the ~30 s fragment (`fragmento.*`), or the full song as `cancion.*` plus where the best part starts, then ask Claude to "process the song of the week". Only this README is tracked.
