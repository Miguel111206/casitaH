# La casita de Hellen

## Antes de dársela
1. Edita `src/textos.js` con tus palabras (sobre todo la carta y el sobre del 26).
2. Las fotos van en `src/fotos/` (hasta 8, cada una es una estrella).
3. Pon tus audios (m4a o mp3, cualquier nombre, los que quieras) en:

| Carpeta | Cuándo suena |
|---|---|
| src/audios/refugio | Ansiedad |
| src/audios/cobija | Tristeza |
| src/audios/jardin | Felicidad |
| src/audios/ventana | Te extraña |
| src/audios/buzon | Quiere cariño |
| src/audios/canciones | Canciones (en La ventana) |

Sale uno al azar y con "Escuchar otro" cambia sin repetir el anterior.
Cada vez que agregues audios o fotos, vuelve a publicar.

## Publicar
Arrastrar la carpeta a Netlify NO activa el correo. Usa una de estas:
- Sube el proyecto a un repo privado de GitHub y conéctalo en Netlify.
- O en terminal: `npm install && npx netlify-cli deploy --build --prod`

En Netlify > Environment variables agrega:
- `RESEND_API_KEY`: tu llave de Resend
- `MIGUEL_EMAIL`: tu correo (con onboarding@resend.dev debe ser el de tu cuenta de Resend)

Vuelve a desplegar y prueba la lucecita antes de enviarle el link.

## En su iPhone
Safari > Compartir > Añadir a pantalla de inicio.
