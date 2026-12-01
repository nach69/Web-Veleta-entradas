# Landing de Veleta (entradas) — memoria del proyecto

Léelo antes de trabajar. Lo mantiene Claude; actualízalo cuando cambie algo.

## ESTA WEB NO ES LA DE SOBREMESA
- Es la web de VELETA, una marca con identidad propia. No tiene un enfoque parecido al de la
  web del grupo Sobremesa: ni estructura, ni diseño, ni tipografía, ni tono, ni plantillas.
- La web del grupo es una web con varias secciones. Esta es UNA SOLA PANTALLA que se vive como
  una experiencia (el abuelo y la tele) y lleva a comprar.
- De Sobremesa se reutiliza SOLO la parte técnica ya probada (ver "Técnica") y las reglas de
  seguridad y legales. Nada de diseño, textos ni estructura.
- Si dudas entre «como en Sobremesa» y «distinto», es distinto. Pregunta a Nacho.
- (26/11) Se quitaron de la fase 1 el estilo de titulares del grupo, «Grupo Sobremesa» como
  responsable y el correo info@ del grupo. No volver a meterlos.
- (27/11, Nacho) **La letra de Veleta ES RL Madena, «un poco estirada»** (la misma familia que
  usa el grupo; el archivo se copió de nach69/Private-). Va en los titulares; textos, datos y
  tramos con la letra del sistema.

## ⚠️ CONCEPTO EN REVISIÓN (27/11, Nacho)
Tras ver la versión publicada (foto + zoom + vídeo + tramos en la tele): «el concepto no nos ha
gustado, ni el resultado»; están confundidos con el concepto del vídeo. Quieren algo MÁS SENCILLO,
con **formato contador (cuenta atrás)** y una **imagen o vídeo más fijo**. Se propusieron
alternativas en el chat (método BICI, solo parte de Idea) y está pendiente que elijan. NO tocar
el código del hero hasta que Nacho decida. Lo técnico (dos estados por fecha, tramos a Lema,
lista de espera, build, Worker, huellas, legales) sigue valiendo para cualquier opción.

- **1/12 (Nacho): le gusta la idea del maletín de Pompeii con CUENTA ATRÁS HASTA QUE ABRE LA
  VENTA, pero con OTRO OBJETO** (no maletín), siempre con nuestra estética (B/N, vintage). Dijo que
  mandaba webs de referencia (llegaron después en el chat: ver abajo).
  Implica un estado nuevo «venta cerrada» (contador + email de aviso/acceso anticipado) antes de
  «con evento» (tramos), con un dato nuevo por evento: fecha y hora de apertura de la venta.
  Objetos propuestos (chat 1/12): taquilla de cine antigua, persiana metálica de bar, caja fuerte
  antigua, telegrama/sobre lacrado. Pendiente que elija.
- **1/12: Nacho pasó 28 webs de referencia** (desde aquí no se abren: todo «Solo leído», por
  búsqueda). Lo útil para el contador: preinscripción/acceso anticipado por email antes de la
  venta (Glastonbury, Tomorrowland, Corteiz); anunciar solo «día y hora» del drop (Nude Project
  «drop martes 21:00», Supreme jueves 11:00); reloj que cuenta hasta el sorteo (Nike SNKRS);
  la espera como espectáculo en directo (Frank Ocean, emisión de él construyendo una escalera
  antes del disco); personalidad de máquina retro que se maneja (Lumon / Severance); misterio y
  casi nada de interfaz (Berghain, Charli XCX «brat»). Sin datos útiles: Pompeii (no aparece el
  maletín), Le Fromage Club, Fred again.., Palace, Kith, ALD, Rosalía, DC10, Razzmatazz, Boiler
  Room, Dekmantel, Keinemusik, Coachella, Amnesia, DICE, Madnesslight, Paripé, Fitz, UNVRS.
  Pendiente: capturas de las que más le gusten.
- **1/12 (Nacho): «vamos a ejecutar las 4 ideas, una tras otra».** Hechos 4 modelos que se pueden tocar en
  `modelo/publico/propuestas/` → en la web de prueba en **/propuestas/** (índice) y /propuestas/taquilla/,
  /persiana/, /caja-fuerte/, /telegrama/, enlazados con «Siguiente». NO tocan la web real ni el hero.
  Motor común `comun.js` (cuenta atrás; `data-estado` cerrado → abriendo → abierto; ?seg=N, ?abre=AAAA-MM-DDTHH:MM
  hora de Madrid, ?abierto; botones Repetir y Abrir ya) + `comun.css`. Demo: la venta abre a los 20 s. El email
  NO envía nada (pone «Modelo: aquí no se envía nada»). Sin JavaScript se ve abierto con los enlaces. Evento de
  prueba Veleta Navidad, tramos a veleta.lema.club. Probado en Chromium (móvil y ordenador, CSP real, sin JS).
  Pendiente: que Nacho elija una (o mezcle) y diga la fecha/hora de apertura de venta de cada evento; luego
  se pasa al motor de la web de verdad (nuevo estado «venta cerrada»).

Referencias nuevas (27/11, por búsqueda web; desde aquí no se pueden abrir las webs, así que
«Solo leído»):
- **Pompeii** (Madrid): Nacho recuerda una web suya en la que «abren un maletín y hay un
  contador». No aparece en búsquedas: pedirle enlace o captura.
- **Corteiz** (Londres): portada con cuenta atrás hasta la hora del drop y alta por email para
  acceso anticipado; anuncia drops solo con la hora, sin imagen ni precio; web con contraseña.
- **Broken Planet**: teasers y cuentas atrás en redes; drops que se agotan en minutos.
- **Travis Scott (Utopia)**: portada con solo el logo y alta para avisos (texto, Discord, email),
  sin fecha.
- **Medusa** (vía Fever): lista de espera para la preventa.
- Plantilla de Framer «Drop Page»: cambia sola entre estados (cuenta atrás → en venta).

## PUNTO ACTUAL (27/11)
- **27/11, tras ver la versión publicada, Nacho cambió el recorrido (MANDA sobre lo anterior):**
  1. La foto se ve QUIETA 2 s con el vídeo ya en la tele (antes 0,7 s: «no se ve el vídeo»).
  2. Zoom LENTO (2,8 s) hasta que el televisor ENTERO ocupa el ancho (no hasta llenar la pantalla
     con el cristal). Medido como `escena.marco` en config.json.
  3. El vídeo sigue DENTRO de la tele hasta el final; abajo, botón «Saltar» (sustituye a «toca
     para saltar»: ya no salta tocando en cualquier sitio).
  4. Al acabar (o al «Saltar»): golpe de cámara y **los tramos aparecen DENTRO de la pantalla de
     la tele** (no en otra pantalla). Arriba del televisor: fecha, «Entradas», nombre · lugar.
     Debajo: email (si toca) y Volver/Continuar. Sin evento: «Estamos esperando al nuevo
     programa» dentro de la pantalla y el email debajo. Sin JavaScript sigue el formato de
     tarjetas debajo de la foto.
  5. «La calidad de la imagen es malísima»: la foto (1536 px) se agrandó x2 y se enfocó (sin IA:
     el entorno no deja instalarla) → `escena.webp` 3072×2048, 144 KB; cabeza recortada de
     nuevo. Vídeo del modelo rehecho a 960×720 (826 KB). Para más calidad hace falta una foto de
     origen con más resolución.
  Constantes en `publico/js/main.js`: FASE_QUIETA_MS 2000, FASE_ZOOM_MS 2800, FASE_SIN_VIDEO_MS
  1500, MARCO_ANCHO 0.94, MARCO_ALTO 0.5, MARCO_CENTRO_Y 0.46. El JS pone en `--pt-*` el
  rectángulo de la pantalla y en `--marco-arriba/abajo` el del televisor; `data-paso` =
  quieta | zoom | video | tramos.
- Hecho: hero nuevo (foto B/N + zoom + golpe de cámara + venta por tramos), en la rama
  `claude/confident-dijkstra-7goz2c`. Todas las pruebas pasan.
- 27/11: **publicada la versión de PRUEBA (el modelo)** en
  https://web-veleta-entradas.super-unit-ca4a.workers.dev (Worker `web-veleta-entradas`, build
  `npm run build:prueba`, publica solo desde la rama). Comprobado en navegador de móvil: evento
  del 24/12, vídeo en la tele, tres tramos, sin errores, nada de terceros, CSP y noindex activos.
  El entorno «Web Veleta» puede abrir esa dirección (permiso de Nacho, 27/11). Cada push a la
  rama se publica ahí solo.
- 27/11: Nacho pasó la **foto de prueba** (1536×1024, señor de espaldas en sillón orejero, tele
  de los 70 con antena sobre un aparador, dos cuadros, mesita con vaso y puro). Puesta como
  `publico/img/escena.webp` (B/N, 55 KB). Pantalla medida a mano: píxeles 590-870 × 193-410
  (≈ 4:3). La cabeza del señor tapa el borde de abajo de la pantalla: se recortó como capa
  `publico/img/escena-cabeza.webp` (2 KB, con transparencia) que va DELANTE del vídeo
  (`escena.primerPlano`). Si cambia la foto, hay que volver a medir y recortar.
- 27/11: **Modelo para enseñar** (`npm run modelo` → `dist-modelo/`, no se publica): datos en
  `modelo/` con un evento de muestra (fecha inventada 31/12/2099 SOLO para que salga «con
  evento»; lo demás PENDIENTE) y en la tele el vídeo de presentación de Casino Veleta × Alegal
  (6/11) que pasó Nacho: recortado a 4:3, B/N, sin sonido, primeros 18 s (sin el cierre con los
  logos de Sobremesa y Alegal), aclarado (gamma 1,45): `modelo/publico/video/casino-veleta-tele.mp4`
  (290 KB) + póster. Ese vídeo es de un evento pasado: no está en `publico/` ni en la web real.
- 27/11 (Nacho): el modelo usa un **evento de prueba**: 24/12/2026 de 15:00 a 20:00, tramos
  «Primer/Segundo/Tercer tramo + 2 cervezas» a 15, 18 y 20 € (nombres de tramo puestos por
  Claude a partir de lo que dijo Nacho), enlace veleta.lema.club, vídeo de Casino Veleta. Nombre
  «Veleta Navidad» y lugar «Valencia» (Nacho, 27/11). La fecha ahora se ve con la hora de fin («15:00–20:00»).
- 27/11 (Nacho): **la pantalla de entradas sigue el formato de Bogart** (pasó captura): línea
  pequeña arriba (fecha y hora), título grande centrado «Entradas» (RL Madena estirada), línea
  destacada (nombre · lugar), tramos como **rectángulos con un poco de volumen** (degradado,
  borde de luz, sombra; sin rayas separadoras ni rótulos de letras espaciadas, «las típicas rayas
  de Claude» que Nacho no quiere) y **dos botones redondos abajo: «Volver» (vuelve a la tele,
  `?intro=1`) y «Continuar» (mismo enlace que los tramos)**. Sin evento: «No hay ningún evento
  ahora mismo» + título + email + «Volver». Cada tramo sigue siendo un enlace directo.
- 27/11 (Nacho): probar SIN Cloudflare: `npm run modelo:archivo` crea
  `dist-modelo/veleta-modelo.html`, UN archivo con todo dentro (≈ 580 KB) que se abre con doble
  clic (`scripts/archivo-unico.mjs`). Ahí no funcionan el envío de emails ni las páginas legales.
- 27/11 (Nacho): **crear el Worker de Cloudflare para ir viéndolo.** Se publica el MODELO:
  build command `npm run build:prueba` (= `DATOS=modelo node scripts/build.mjs`, sale en `dist/`),
  deploy `npx wrangler deploy`, rama de producción `claude/confident-dijkstra-7goz2c` (no hay
  `main` aún). Nombre del Worker: **`web-veleta-entradas`** (así lo creó Nacho; `wrangler.jsonc` corregido el 27/11).
  Dirección de prueba: **https://web-veleta-entradas.super-unit-ca4a.workers.dev**. `_headers` lleva
  `X-Robots-Tag: noindex, nofollow` para TODA la web mientras sea de prueba: QUITARLO al lanzar.
  Para lanzar de verdad: build command → `npm run build`, quitar el noindex, y pasar a `main`.
  Ojo: el evento de prueba (24/12) deja de verse el 25/12 y sale «sin evento».
- 27/11: corregido que la segunda pantalla se salía por los lados en el móvil con textos largos
  (pruebas nuevas: «no se sale por los lados»). Nacho reenvió los logos blanco y negro (son los
  mismos que ya había). La letra de Veleta sigue SIN aparecer en el Drive ni en el chat.
- Siguiente: «ir acabando cositas para sacar modelos». Faltan: archivo de la letra, tramos y
  precios, primer evento (y su vídeo 4:3), dominio de envío para Resend, titular legal, Worker de
  Cloudflare. (Lo de «Eusebio» no hace falta: Nacho, 27/11.)

## Quién y cómo hablarle
- Cliente: Nacho (socio de Grupo Sobremesa; Veleta es una de sus marcas). Español, sin jerga,
  pasos numerados. Consultarle antes de cambios grandes. Le gusta ver opciones.
- Nacho no puede abrir archivos .md ni .docx enviados: las explicaciones, en el chat.
- Tono de los textos: natural y cercano, nada de lenguaje de pitch ni de "agencia".
- No mezclar con la web del grupo (nach69/Private-), la app de tareas (nach69/Sobremesa)
  ni la futura web de fidelización de Veleta.

## Estado (26/11/2026)
- Repositorio: github.com/nach69/Web-Veleta-entradas (público). Creado vacío por Nacho el 26/11.
- Fase 1 (estructura, sin diseño) en la rama `claude/confident-dijkstra-7goz2c`, **sin
  publicar**: todavía no existe `main` ni el Worker de Cloudflare. GitHub tomó esa rama como
  principal por ser la primera; ordenarlo al publicar.
- `datos/eventos.json` está vacío a propósito (no hay evento confirmado): la web sale en el
  estado «sin evento». Los eventos de prueba viven solo en `tests/fixtures/`.
- Datos de Nacho (26/11): ticketera **Lema**, enlace general https://veleta.lema.club (para
  comprar mientras no haya enlace propio del evento); correo de Veleta **veletavlc@gmail.com**;
  Instagram https://www.instagram.com/veletavalencia/; identidad en Instagram y en el Drive
  (ver «Identidad de Veleta»). El titular legal lo pasa Nacho al final.
- (26/11) Hero rehecho según las «decisiones finales» de Nacho (ver abajo): foto B/N casi quieta
  + zoom + sacudida + segunda pantalla a pantalla completa con TRAMOS. Sin publicar.
- Pendiente de Nacho: foto definitiva de la escena (si cambia la de prueba), nombres y precios de
  los tramos de cada evento, primer evento, dominio, dirección de envío de Resend (EMAIL_FROM),
  titular legal, Worker de Cloudflare.
- Desde aquí no se pueden abrir veleta.lema.club ni instagram.com (red del entorno): el enlace
  de Lema está puesto tal cual lo dio Nacho, sin comprobar.

## Qué es esta web
Landing de UNA SOLA PANTALLA, ultrarrápida, pensada para vender entradas (email → comprar).
Móvil primero: casi todo el tráfico viene de Instagram. Mismo diseño en móvil y en ordenador.
Referencia principal de estructura: https://www.bogartconcept.es/ (ver "Referencias").

Veleta es una marca de tardeo para gente joven en Valencia.
Concepto: la primera pantalla es un señor mayor de espaldas en su sillón viendo la tele. Lo que
emite la tele es el evento. De ahí se pasa a la pantalla de venta.

## IMPORTANTE: qué es definitivo y qué no
- DEFINITIVO: la estructura (estados, recorrido, reglas, datos por evento) y las decisiones
  finales del hero de abajo.
- Existe un prototipo HTML de prueba que solo sirvió para ver la lógica: NO copiar nada de él.
- (26/11, Nacho, más tarde) **Colores de la marca: SOLO BLANCO Y NEGRO.** Paleta menta/amarillo
  quitada del código el 26/11. Lo PENDIENTE va en rojo (no es diseño).

### Decisiones finales del hero (Nacho, 26/11; mandan sobre lo anterior)
1. Solo blanco y negro. Logos negro/blanco (en la web: el blanco). Letra: RL Madena estirada en
   titulares (27/11), servida desde la web; nada de fuentes externas.
2. La escena es una foto B/N casi quieta (salón español de los 60-80): señor DE ESPALDAS en su
   sillón viendo una tele de tubo. Todo el movimiento lo pone la web, nunca la imagen. En la
   foto: nada de textos, logos, veleta ni objetos modernos.
3. La pantalla de la tele es un rectángulo definido sobre la foto (`config.json` → `escena`). El
   vídeo del evento (4:3, B/N, sin sonido) se reproduce dentro.
4. ~~Intro de ~3,5 s~~ → cambiado el 27/11: 2 s quieta → zoom lento al televisor entero → vídeo
   hasta el final («Saltar» abajo) → golpe de cámara → tramos dentro de la tele (ver arriba).
5. Golpe de cámara: 2-3 oscilaciones laterales (±1,5 % translateX, giro ≤ 0,3°), frenando, con un
   destello en la pantalla. Al final el vídeo se pausa.
6. (27/11: ahora los tramos van DENTRO de la pantalla de la tele; ver «PUNTO ACTUAL».) Antes: segunda pantalla a pantalla completa: nombre, fecha, lugar y la
   lista de TRAMOS (tarjetas grandes: nombre + precio) y botones «Volver»/«Continuar» (formato
   Bogart, 27/11). TODOS los tramos y «Continuar» llevan al MISMO enlace (el del evento o
   veleta.lema.club). Son `<a href>` normales: funciona sin JavaScript. Sin estado de
   agotado. **Sin animación al pulsar: se navega y ya** (se quitó la reacción del abuelo).
7. Tema secundario por evento (`tema`: acento y/o textura). Por defecto null = B/N puro. No
   inventar temas.
8. Sin evento: misma intro con nieve animada en la tele; luego «Estamos esperando al nuevo
   programa» + email («Avísame cuando empiece la emisión»). Mismo flujo de lista de espera.
9. Email antes de la ticketera (`emailAntesDeComprar`) se mantiene; con «opcional» nunca frena.
10. Se mantiene: dos estados por fecha (Madrid, al cargar; madrugada → día siguiente; el más
    próximo gana), +18, sin analítica, nada de terceros sin consentimiento, SIEMPRE sin sonido
    (botón «Activar sonido» quitado el 26/11 a petición de Nacho).
- (26/11, Nacho) **Estética vintage / retro**: fotografía antigua de salón (años 60-80), en B/N.
  Elementos centrales: el señor en el sillón y la tele.
- Referencias de imagen (Drive, carpeta 1i7ZUqfNOx_jt9h0t9RmIY7kIWBQb7Z2V, vistas el 26/11):
  «referencia primera toma web» (contraluz de ventana, persona en sillón a la izquierda, tele a la
  derecha con el único punto de luz en pantalla), «señor al lado de tele» (retrato a cámara con
  flash, años 70-80), «señor viendo la tele en sillon» (plano general con gran angular, tele
  pequeña al fondo), «abuelo en sillon» (retrato vertical con luz lateral de ventana),
  «ejemplo tele antigua web» (tele-mueble de los 60, frontal), «ejemplo foto tele antigua»
  (tele de los 70 frontal; foto de Getty con marca de agua: solo referencia, NO usar). Hay
  además «fotos web veleta.zip» sin revisar.
- Más referencias (26/11, misma carpeta): «foto abuelo en sillon» (luz de lámpara de pie,
  gramófono), «foto abuelo viendo tele» y «foto abuelo viendo tele 2» (abuelo de espaldas/perfil,
  tele en una estantería llena de fotos en B/N; parecen hechas con IA), «foto niño viendo tele»
  (tele centrada con antena, niño de espaldas; Getty con marca de agua: NO usar), «foto chicas
  viendo tele» (vertical, sofá desenfocado como marco), «foto familia viendo tele» 1, 2 y 3
  (años 60-80; la 3 es España 1981 con la tele sin señal y el padre moviendo la antena).
- Propuestas finales del hero (chat del 26/11): 1 Eje central de espaldas, 2 Hombro en diagonal,
  3 La pared de fotos, 4 Contraluz. Descartadas: gran angular (tele muy pequeña en móvil) y
  retrato a cámara (rompe la idea de «ver la tele con él»). La decisión final (señor de espaldas,
  foto casi quieta) va en la línea de la opción 1.

## Método BICI (secundario)
En Veleta se aplica a las tareas creativas abiertas: **B**riefing (qué problema y qué queremos
conseguir), **I**nsight (qué necesita y qué motiva a la persona), **C**oncepto (cambiar de
perspectiva para no caer en lo de siempre) e **I**dea (ideas con técnicas anti-página-en-blanco,
defendiendo qué necesidad resuelve cada una).
- Ya está aplicado: de ahí salieron el abuelo y la tele y los dos estados. No
  repetir el proceso entero ni replantear el concepto. Mandan los criterios de este documento.
- Usarlo solo si surge una decisión creativa nueva que el documento no cubre (p. ej. el aspecto
  visual final, punto 5 de «Por decidir») y, aun así, consultar antes a Nacho.

## Los dos estados (cambian solos según la fecha del evento)
| Estado | Cuándo | Qué ve la gente | Qué consigue |
|---|---|---|---|
| Con evento | Hay un evento con fecha por delante | La tele emite el vídeo del evento → zoom → golpe de cámara → venta por tramos | Entradas |
| Sin evento | No hay evento, o ya pasó la fecha | Tele con nieve → zoom → golpe de cámara → "Estamos esperando al nuevo programa" + email | Lista de espera |

- No hay tercer estado: las entradas agotadas se resuelven en la ticketera.
- Al pasar la fecha del evento vuelve sola al estado sin evento (hora de Madrid; si acaba de
  madrugada, sigue visible hasta el día siguiente).
- Evento con enlace de compra a `null`: los tramos llevan al enlace general de la ticketera
  (`config.json` → `ticketera.enlaceGeneral`, hoy https://veleta.lema.club; Nacho, 26/11). Solo si
  ese también es `null`, sale «Entradas pronto» y los tramos van sin enlace. Sin tramos (`null` o
  `[]`): una sola fila «Comprar entrada» + PENDIENTE. Nunca inventar precios ni fechas.
- Verificar que el cambio de estado funciona al cargar la página (no solo en cada build).

Cómo está hecho: la build mete en la página TODOS los eventos futuros más el bloque «sin
evento», cada uno con `data-bloque`. `publico/js/estado.js` (en `<head>`, antes de pintar) lee
`<meta name="veleta-eventos">` (id + último día visible), calcula el día de hoy en Madrid y pone
`<html data-actual="ev-…">` o `data-actual="ninguno"`; las reglas CSS que enseñan solo ese
bloque las genera la build en `css/estado-<huella>.css`. Si hay varios eventos futuros se
enseña el más próximo. Sin JavaScript se ve el estado del momento de la build.

## Recorrido con evento
1. Entra y ve la foto del salón con el vídeo del evento en la tele (sin sonido).
2. Intro automática ~3,5 s: quieta → zoom → golpe de cámara. Un toque en cualquier sitio la
   salta. Quien ya la vio en esta visita va directo a la segunda pantalla (sessionStorage dentro
   de try/catch; clave `veleta_intro`). Con «reducir movimiento»: sin zoom ni sacudida, solo un
   fundido (el vídeo sí se reproduce).
3. Segunda pantalla: nombre, fecha, lugar y tramos. Escenografía: NO cobra nada; cada tramo es
   un enlace normal a la ticketera (misma pestaña, sin esperas).
4. Tras comprar, fuera de la web, el comprador recibe por email un vídeo exclusivo.

La web NO sabe si alguien ha pagado, solo si ha pulsado.

Cómo está hecha la escena: `.escena__lienzo` tiene la proporción de la foto y se recorta tipo
«cover» con CSS (variables generadas en `css/estado-<huella>.css`). La tele (`.tele`) se coloca
con los % de `escena.pantalla`. El zoom calcula en JS la escala para que el rectángulo llene la
vista (×1,02) con `transform-origin` en su centro, usando Web Animations (ids `zoom`,
`sacudida`, `destello`, `fundido`). Sin JavaScript, la escena se ve entera (con su proporción)
encima de la segunda pantalla.

## Datos por evento (`datos/eventos.json`; marca solo en `datos/config.json`)
Si falta algo, `null` y la web lo marca como PENDIENTE:
1. `fecha` (ISO, hora de Madrid: `"2026-12-12T23:00"`) + `horaFin` opcional (`"05:00"`)
2. `enlaceCompra` (enlace del evento en Lema; si es `null`, se usa el general de Lema)
3. `videoTele` (mp4 4:3 en `publico/video/`; se ve en B/N) + `posterTele` opcional
4. `videoExclusivo` (solo referencia: se manda por email, no se usa en la web)
5. `tramos`: `[{ "nombre": "…", "precio": 15 }]` (precio número en euros, ≥ 0, máx. 2 decimales; o null)
Más: `nombre`, `lugar`, `"censurado": true` para eventos aún secretos y `tema` opcional
(`{ "acento": "#rrggbb", "textura": "archivo en publico/img/texturas/" }`). `precio` suelto ya no
existe: la build lo rechaza con un mensaje.

Escena (`config.json` → `escena`): `imagen` (null = gris PROVISIONAL), `ancho`, `alto`,
`pantalla { x, y, ancho, alto }` en % de la foto, `ratioVideo` ("4:3") y `primerPlano`
(opcional: `{ imagen, x, y, ancho, alto }`, recorte con transparencia de lo que en la foto queda
delante de la pantalla; se pinta encima del vídeo; solo si hay foto). La build valida todo y
avisa si la pantalla se sale de la franja que se ve en el móvil o no es 4:3.

## Referencias de webs (para inspirarse en la LÓGICA, no para copiar el diseño)
Regla: de cada referencia se toma una idea concreta de cómo funciona. No se copia su aspecto,
colores, textos ni imágenes. Abre cada enlace (en móvil y en ordenador) antes de proponer nada.
Las marcadas "Visto" las ha abierto Claude en un navegador; las marcadas "Solo leído" se
conocen por texto y hay que comprobarlas.

### Referencia principal
**Bogart Concept** — https://www.bogartconcept.es/  (Visto)
- Qué mirar: la pantalla de entrada es un gesto («click here to play»), no un menú. Al pulsar,
  pasa a una pantalla de TICKETS. Cuando no hay evento, esa pantalla lo dice claramente
  («No event is available right now») con botones Back / Continue.
- Qué nos sirve: entrada-gesto, venta a un paso y estado sin evento como pantalla propia.
- Qué NO copiar: el naranja, el dragón, el logo de la cerveza, los textos en inglés.
- Diferencia con lo nuestro: nuestro estado sin evento no es solo un aviso, capta emails.

### Ropa
**Belaguer** (Valencia) — https://www.belaguer.com  (Visto)
- Qué mirar: foto a pantalla completa y un menú diminuto en el centro (SHOP, ABOUT, INFO, CART).
  Poquísima interfaz; la tienda está a un clic.
- Qué nos sirve: cuánto se puede quitar de la interfaz sin perder claridad.
- Qué NO copiar: la fotografía ni el logo. Ojo: pide aceptar cookies nada más entrar; la
  nuestra solo debe cargar terceros tras «Aceptar».

### Fiesta
**El Tardet** (tardeo, Barcelona) — https://eltardet.es  (Visto)
- Qué mirar: botón de «Comprar entradas» siempre visible en la cabecera (en ordenador).
- Qué NO copiar: la estructura, que es de web con varias secciones, ni que el botón grande de
  la portada sea de reserva y no de compra. En Veleta el botón principal es el de comprar.

**elrow** (Barcelona) — https://elrow.com  (Visto)
- Qué mirar: tono y energía de marca y botón «Próximos eventos» siempre en la cabecera.
- Qué NO copiar: la estructura, que es de web grande con muchas secciones.

### Solo leídas (comprobar antes de usar)
- **Nite Riot** — https://tympanus.net/codrops/2025/04/15/nite-riot-minimalism-gets-a-wild-side/
  «Minimalismo con un toque de caos»: interfaz sobria y pantalla de carga con personalidad. Es
  una web de productora, no vende nada: solo para ver cómo se mete carácter en algo mínimo.
- **N8BM Wien** — https://n8bm-wien.webflow.io
  Iniciativa de vida nocturna de Viena. Modo oscuro, formas geométricas y efectos al pasar el
  ratón. No vende entradas: solo referencia de ambiente.
- **Plantilla Nightlist** — https://www.framer.com/marketplace/templates/nightlist/
  Mecanismo parecido al nuestro: empieza con una entrada digital que, al tocarla, revela la
  página del evento con un botón. Es una plantilla, no una marca real.

### Dónde buscar más (no se pudieron abrir desde aquí)
- https://www.awwwards.com/websites/fashion/
- https://www.awwwards.com/websites/single-page/
Si Nacho trae nuevas referencias, añadirlas aquí con el mismo formato (qué mirar / qué nos
sirve / qué NO copiar) y marcar si se han visto o no.

### Lo que sacamos de todas
1. La entrada es un gesto, no un menú.
2. El estado sin evento es una pantalla con sentido propio (y capta emails).
3. Poca interfaz: como mucho, el botón de comprar siempre visible.
4. La personalidad va en el contenido y el movimiento, no en cargar la pantalla de elementos.

Nota (26/11): decidido por Nacho: intro automática (~3,5 s); un toque la salta.

## Por decidir (PARAMETRIZADO en `datos/config.json` → `opciones`; no elegir por Nacho)
1. Cómo sacamos la lista de compradores: exportar a mano de la ticketera (recomendado para
   empezar) / aviso automático / código único. Confirmar qué ticketera usa Veleta y qué permite.
   (No afecta a la web todavía; sale PENDIENTE en privacidad.)
2. ¿Email antes de ir a la ticketera? `emailAntesDeComprar`: `no` / `opcional` (puesto) /
   `obligatorio`. Sin JavaScript nunca se pide (el enlace funciona igual).
3. Vídeo exclusivo: extra distinto / mismo vídeo del evento completo / decidir por evento;
   y cuándo se manda. (Solo `videoExclusivo` como referencia.)
4. ~~Reacción del abuelo~~: quitada (Nacho, 26/11: al tocar un tramo se navega sin animación).
5. Aspecto del abuelo (ilustración, vídeo real, foto con animaciones): lo decide el diseño.
6. A dónde van los emails de la lista de espera (herramienta de email / hoja de cálculo →
   base de asistentes de Veleta / ambas). Hoy: un correo por alta a `EMAIL_TO`.
7. Sonido: decidido (26/11): SIEMPRE sin sonido; botón «Activar sonido» quitado.
8. Medición: la regla es «sin analítica». No hay ningún contador. Preguntar a Nacho antes de
   añadir nada.
9. Fotos, preguntas frecuentes o pie con más contenido: NO. Solo Instagram y legales en el pie.
10. Correo (26/11, Nacho): Veleta usa **veletavlc@gmail.com**. Es el email de contacto de los
    legales (`config.json` → `email`) y el destino de las altas (`EMAIL_TO` en `vars` de
    `wrangler.jsonc`). Falta `EMAIL_FROM`: Resend solo envía desde un dominio verificado (no
    desde Gmail), así que hace falta un dominio (¿de Veleta?) y el visto bueno del informático
    para AÑADIR sus registros DNS. Sin EMAIL_FROM o sin clave no se envía y se avisa a la persona.
Duraciones de la intro: constantes `FASE_QUIETA_MS`, `FASE_ZOOM_MS`, `FASE_SACUDIDA_MS` en
`publico/js/main.js`. `opciones` solo admite `emailAntesDeComprar` (la build rechaza lo demás).

## Reglas que ya nos funcionaron (no repetir errores)
- **No inventar datos** (fechas, sitios, precios, cuentas, nombres): lo que falta va a `null`
  y la web lo marca como PENDIENTE. Eventos: solo los que confirme Nacho.
- Eventos +18. Nada de fotos de menores.
- Nada de terceros antes de aceptar cookies; sin analítica. Lo externo (iframes, píxeles) se
  marca con `data-consent-src` y solo se carga tras «Aceptar». El aviso de cookies solo
  aparece si la página tiene algo marcado así (hoy no hay nada, así que no sale).
- **DNS**: el correo del grupo está en Google Workspace. Guardar todos los registros (MX, SPF,
  DKIM, DMARC) antes de tocar nada y no tocar el DNS sin el visto bueno de Nacho y del
  informático. Para enviar con Resend solo se AÑADEN registros.
- Con «reducir movimiento»: sin zoom ni parallax, solo fundidos; el vídeo de la tele SÍ se
  reproduce.
- Cada efecto de movimiento va marcado [MOV-n] en CSS y JS para poder quitarlo por separado:
  [MOV-1] zoom a la tele, [MOV-2] golpe de cámara (+ destello), [MOV-3] nieve de «sin señal»,
  [MOV-4] grano de película animado, [MOV-5] parpadeo de la luz de la tele.
- Guardar en el navegador siempre dentro de try/catch (modo privado).
- Rendimiento: es el objetivo principal. Nada de librerías pesadas ni fuentes externas.
  Hoy (26/11): HTML+CSS+JS ≈ 12 KB comprimidos + logo 9 KB; la foto (≈150-200 KB, WebP/AVIF)
  y el vídeo van aparte. La build avisa si la foto pasa de 200 KB.

## Técnica (solo infraestructura, reutilizada de la web de Sobremesa y ya probada)
- Web estática con generador propio sin dependencias: `scripts/build.mjs` junta `plantillas/` +
  `datos/` + `publico/` en `dist/`. Motor mínimo: `{{> parcial}}`, `{{{bloque}}}` (HTML),
  `{{clave}}` (dato escapado; null = PENDIENTE). Páginas: la landing, 3 legales, «gracias»,
  «error al enviar» y 404. Para las pruebas:
  `DATOS=tests/fixtures/estados DIST=dist-pruebas node scripts/build.mjs` (el `config.json` y la
  carpeta `publico/` de DATOS, si existen, se ponen encima de los reales).
- La build COMPRUEBA los datos (fechas mal escritas, vídeo que no existe, opciones con valores
  raros…) y si hay error no publica: la web sigue como estaba y el error sale explicado en
  español en Cloudflare.
- Publicación: Cloudflare **Worker** con Static Assets (plan gratuito), conectado a GitHub,
  publica desde `main` (de momento, desde la rama `claude/confident-dijkstra-7goz2c`). Worker
  `web-veleta-entradas`; debe coincidir con `name` en `wrangler.jsonc`. Build `npm run build`, deploy
  `npx wrangler deploy`. **No usar Netlify.** Crearlo como Worker, no como Pages.
- `src/worker.js` solo actúa en `/api/*` (`run_worker_first`); el resto lo sirve Cloudflare.
- Lista de espera por email: `/api/lista` → `src/lista.js` (equivale al `contacto.js` de
  Sobremesa) + `lib/formulario.mjs`, envío por Resend (RESEND_API_KEY como secreto; EMAIL_FROM;
  EMAIL_TO). El email antes de comprar va al mismo sitio con `tipo=compra` (keepalive, no frena
  la compra). Antispam sin captcha: campo trampa, tiempo mínimo de 3 s (solo si llega la marca
  de tiempo, que pone el JS; sin JS llega vacía y se acepta: si no, nadie sin JavaScript podría
  apuntarse) y comprobación de origen (no hay límite de enlaces: solo hay un campo de email).
  A los robots se les responde «ok» sin enviar. Sin JavaScript lleva a `/gracias/` o
  `/error-envio/`.
- Consentimiento: el correo que llega guarda fecha, IP y el texto exacto que vio la persona.
  Los textos viven en constantes (`TEXTO_ALTA_LISTA`, `TEXTO_ALTA_COMPRA`) y un test comprueba
  que coinciden con los de la página.
- `publico/_headers`: CSP estricta (todo 'self'; ni scripts ni estilos en línea: las opciones
  van en `<meta name="veleta-opciones">`), cabeceras de seguridad, caché larga para imágenes.
  `noindex` en la dirección workers.dev [RELLENAR cuando exista].
- La build genera `robots.txt`, Open Graph y 404. Con `dominio` a `null` no pone direcciones
  absolutas (canonical, og:url, og:image) ni `sitemap.xml`, y lo avisa.
- Pesos: la build avisa si un vídeo pasa de 3 MB o una imagen de 500 KB. Vídeo mp4 con póster,
  que se pausa cuando no se ve.
- Fuentes propias servidas desde la web, solo los pesos que se usan: RL Madena 400 (34 KB, con
  preload y caché de un año).
- **Huellas en las direcciones** (27/11): la build añade `?v=<huella del contenido>` a todo lo de
  /css, /js, /img, /video y /fuentes (en las páginas y dentro de los url() de los CSS). Motivo: Nacho
  seguía viendo la versión vieja porque el móvil guardaba copias (CSS/JS 1 h, imágenes 7 días).
- Capas de ambiente baratas: grano (`publico/img/grano.svg`, 300 bytes), viñeteo y barrido con
  degradados CSS, luz de la tele con `opacity`.

## Tipografía y estilo
- Manda la identidad de Veleta (colores, letra, logo). NO usar por defecto la tipografía, los
  colores ni el estilo de la web del grupo.

### Identidad de Veleta (revisado el Drive el 26/11; colores y logo aplicados el 26/11)
- Dónde: Drive compartido → Eventos +18 → «Veleta » → «Logos / Recursos generales VELETA»
  (PNG, AI, «RECURSOS MANU» → logos veleta → PNG/AI/SVG) y la carpeta Marketing de cada evento
  (p. ej. «(7) Evento 6 Noviembre» → Marketing: Visuales Alegal, Vídeo presentación, Portada).
  Instagram @veletavalencia (no se puede abrir desde aquí).
- Colores que salen en los nombres de los logos: azul menta #8FCDC0, amarillo #C3C500
  («amarillo premiere»), negro y blanco. **Para la web, solo negro y blanco (Nacho, 26/11).**
- Logos: negro, blanco, blanco y negro, azul #8FCDC0, amarillo #C3C500, versiones «SIN
  VALENCIA», «azul hueco» y «grafiti negro». Originales en .ai.
- Letra (Nacho, 27/11): **RL Madena «un poco estirada»**. En `publico/fuentes/rl-madena.woff2`
  (copiada de nach69/Private-; la licencia web del grupo cubre también Veleta: confirmado por
  Nacho el 27/11). En CSS: `--titulos` y `--estirado: 1.15` (letra 1,15 veces
  más alta y estrechada con `scaleX(1/1,15)`, con el ancho compensado, para que los titulares de
  varias líneas ocupen su alto real). Para estirar más o menos, cambiar solo `--estirado`.
- «Eusebio»: no hace falta (Nacho, 27/11).
- Logos en la web (`publico/img/`, recortado el margen vacío): `logo-veleta-blanco.png` (segunda
  pantalla y pie; del Drive, «logo veleta blanco.png») y `logo-veleta-negro.png` (guardado, sin
  usar ahora). El menta se borró el 26/11. `og.jpg` = logo blanco sobre negro, 1200×630. La
  carpeta SVG del Drive está vacía.

## Material de Veleta que ya existe (en nach69/Private-)
- Vídeo recap de Casino Veleta (`publico/video/casino-veleta.mp4`) y su póster.
- Fotos en `galeria/veleta/fotos-web-base/` y `publico/img/nosotros.jpg`.
- Disponibles, pero NO decidido que se usen en esta landing (no se han copiado).

## Legal (reutilizar de Sobremesa solo como base, adaptándolo a Veleta)
- Aviso legal, privacidad y cookies en `plantillas/legal-*.html` (borrador 26/11), adaptados a
  Veleta, sin nombres ni frases de Sobremesa.
- Pendiente: datos del titular de Veleta (los pasa Nacho), email de contacto, validar Resend,
  cómo se manda el vídeo exclusivo (sale PENDIENTE en privacidad).
- Información básica de privacidad bajo el formulario de la lista de espera y bajo el email
  antes de comprar.
- Alta rápida sin casilla: escribir el email y pulsar el botón es el consentimiento, con el
  texto a la vista. Que lo confirme el asesor.

## Cómo trabajar
- Probar antes de subir: `npm test` (36 pruebas), `npm run test:navegador` (86 comprobaciones en
  Chromium: los dos estados, cambio por fecha moviendo el reloj, móvil y ordenador, con y sin
  JavaScript, fases de la intro, saltar, segunda visita, «reducir movimiento», tramos al mismo
  enlace, tema, solo B/N, nada de terceros, sin errores JS ni de CSP, formularios, enlaces) y
  `npx wrangler deploy --dry-run`.
- Para ver la web publicada: pedir permiso para abrir la dirección workers.dev del Worker y
  developers.cloudflare.com.
- Commits en español; push a `main` = publicar. Trabajar en una rama y avisar antes de publicar.
- Guardar cada decisión de Nacho en este archivo, con su fecha.

## Piezas técnicas que se copiaron de la web de Sobremesa
Solo infraestructura; ninguna plantilla de diseño ni texto de marca.
- Motor: `scripts/build.mjs` y `scripts/lib.mjs` (recortados y adaptados a una sola pantalla).
- Formulario y correos: `src/worker.js`, `src/lista.js`, `lib/formulario.mjs`.
- Cloudflare y seguridad: `wrangler.jsonc` y `publico/_headers`.
- Cookies: `plantillas/parciales/cookies.html` (texto reescrito). No hay invitación a la
  newsletter: la lista de espera ya es la pantalla «sin evento».
- Textos legales: `plantillas/legal-*.html`, adaptados.
- Pruebas: carpeta `tests/`. Guía de eventos: `README.md`.
