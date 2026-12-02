//aqui va lo que sale cada dia
//tipos: "mensaje", "foto", "cancion", "cupon", "frase", "lista", "raspa", "voz", "globos", "puzzle", "pregunta", "carta", "galleta", "quiz", "ruleta", "nieve", "arbol", "carrusel", "candado", "adivina", "planes", "contador", "chat"
//fotos: guardalas en la carpeta fotos y pon el nombre, ej "dia3.jpg"
//canciones: link de spotify o youtube

const dias = {
  1:  { tipo: "foto", titulo: "Nuestro Primer Recuerdo", imagen: "PrimeraFoto.jpeg", texto: "Guardo esta foto con mucho cariño" },
  2:  { tipo: "frase", titulo: "", frase: "No estaba en mis planes enamorarme de ti, pero fuiste la mejor casualidad de mi vida.", autor: "Frida Kahlo", texto: "Esta frase me recuerda que cuando menos lo esperaba, la vida me dio la oportunidad de conocerte." },
  3:  { tipo: "cupon", titulo: "", vale: "Una cita", texto: "El día que tú quieras y donde tú quieras." },
  4:  { tipo: "foto", titulo: "", imagen: "MomentoFeliz.jpeg", texto: "Esta foto me recuerda lo bien que la paso contigo en cualquier lado." },
  5:  { tipo: "cancion", titulo: "", cancion: "Doggy", artista: "Quevedo", audio: "Doggy.m4a", texto: "Cada vez que suena esta canción me acuerdo de ti (con la lengüita fuera)" },
  6:  {
    tipo: "lista",
    titulo: "6 días, 6 cosas que me encantan de ti",
    items: [
      "Tu cariño",
      "El esfuerzo que le pones a todo lo que haces",
      "Tus ojos",
      "El sonido de tus bostezos JAJAJAJA",
      "Tu sentido del humor",
      "Lo increíble que haces que me sienta contigo"
    ],
    texto: "(faltan muchas cosas más JAJAJA)"
  },
  7:  { tipo: "raspa", titulo: "", imagen: "FotoFavorita.jpeg", texto: "Esta es mi foto favorita (por ahora)" },
  8:  { tipo: "voz", titulo: "Mi Momento Favorito del Día", audio: "MomentoFavDia.wav" },
  9:  { tipo: "globos", titulo: "", palabras: ["Te", "amo", "con", "todo", "mi", "corazón"] },
  10: { tipo: "puzzle", titulo: "Arma nuestra foto", imagen: "Rompecabezas.jpeg", texto: "Un pequeño jueguito JAJAJAJA" },
  11: { tipo: "pregunta", titulo: "", pregunta: "¿Me das un beso cuando nos veamos?", texto: "Sabía que dirías que sí 😘" },
  12: { tipo: "galleta", titulo: "Galleta de la fortuna", fortuna: "Este diciembre vas a recibir muchos besos de alguien que te ama 😘", numeros: "07 · 09 · 26" },
  13: {
    tipo: "quiz",
    titulo: "¿Cuánto me conoces?",
    //correcta: 0 = primera opcion, 1 = segunda, 2 = tercera
    preguntas: [
      { pregunta: "¿Cómo se llama el peluche que te regalé?", opciones: ["Stitch", "Totona", "Toribio"], correcta: 1 },
      { pregunta: "¿Qué película vimos en nuestra primera cita?", opciones: ["Los Juegos del Hambre", "Clayface", "Verity"], correcta: 2 },
      { pregunta: "¿Quién te ama mucho?", opciones: ["Causa", "Gabriel", "Todas las anteriores"], correcta: 2 }
    ]
  },
  14: { tipo: "frase", titulo: "", frase: "Solo sé que me pasaría toda una vida así, hablando contigo, follando contigo, soñando contigo, todo contigo.", autor: "Alice Kellen, Todo lo que nunca fuimos", texto: "Esta frase de tu libro favorito me encanta porque me recuerda que quiero todo contigo, y me encantaría tener la oportunidad de intentarlo." },
  15: {
    tipo: "ruleta",
    titulo: "Ruleta de premios",
    opciones: [
      "Un helado 🍦",
      "Película a tu elección 🎬",
      "Sesión de masajes hecha por mí",
      "Un abrazo de 5 minutos 🤗",
      "Desayuno sorpresa 🥐",
      "Un día de mimos 💕"
    ],
    //premio: el numero de la opcion donde siempre cae (empieza en 0)
    premio: 2,
    texto: "Qué suerte tienes 😏 Cóbramelo cuando quieras."
  },
  16: { tipo: "nieve", titulo: "", imagen: "FotoBeso.jpeg", placa: "P & G", texto: "Un besito para ti 😘" },
  17: { tipo: "arbol", titulo: "Decora el arbolito", palabras: ["bella", "hermosa", "guapa", "radiante", "maravillosa", "increíble", "te amo ❤️"] },
  18: {
    tipo: "carrusel",
    titulo: "Nuestros recuerdos",
    recuerdos: [
      { archivo: "Recuerdo1.jpeg", frase: "Nuestra date en Café Europa" },
      { archivo: "Recuerdo2.jpeg", frase: "El día que vimos La Isla de las Tentaciones en biblio" },
      { archivo: "Recuerdo3.jpeg", frase: "Mis filtros de Snap" },
      { archivo: "Recuerdo4.jpeg", frase: "Tus facturas" },
      { archivo: "Recuerdo5.mp4", frase: "Dame hombro" },
      { archivo: "Recuerdo6.mp4", frase: "Las pupsy patitas JAJAJAJA" }
    ]
  },
  19: {
    tipo: "candado",
    titulo: "Abre el candado",
    clave: "0709",
    pista: "(pista: el día que me escribiste en snap)",
    frase: "De pronto, una palabra cambia el rumbo de un día y abre una historia que nadie había previsto.",
    autor: "Julio Cortázar"
  },
  20: {
    tipo: "adivina",
    titulo: "Adivina la canción",
    audio: "AhoraSiempre.m4a",
    //inicio: segundo donde empieza el fragmento, segundos: cuanto dura
    inicio: 0,
    segundos: 5,
    opciones: ["Columbia", "Ahora y Siempre", "Punto G", "Quédate"],
    correcta: 1,
    vale: "Elegir la próxima película que veamos en el cine 🎬",
    texto: "Tú eliges, yo pago"
  },
  21: {
    tipo: "planes",
    titulo: "Planes para el 2027",
    planes: [
      { icono: "⚽", texto: "Ir al estadio" },
      { icono: "🎤", texto: "Ir al concierto de Quevedo" },
      { icono: "⛰️", texto: "Subir al Ávila" },
      { icono: "🎬", texto: "Ir al cine" },
      { icono: "🏖️", texto: "Ir a la playa" }
    ]
  },
  22: {
    tipo: "contador",
    titulo: "Desde que hablamos",
    desde: "2026-09-07T00:00:00",
    desdeTexto: "7 de septiembre de 2026",
    texto: "Para que tengas una idea del tiempo que llevamos hablando"
  },
  23: {
    tipo: "chat",
    titulo: "",
    nombre: "Gabriel",
    //de: "g" = Gabriel, "p" = Paula (ella toca para enviarlo), "s" = aviso gris
    mensajes: [
      { de: "s", texto: "7 de septiembre de 2026 · todo empezó con un snap" },
      { de: "s", texto: "Hoy · 23 de diciembre" },
      { de: "g", texto: "Hola, mi amor" },
      { de: "p", texto: "Holaa" },
      { de: "g", texto: "¿Sabes qué estaba pensando?" },
      { de: "p", texto: "¿Qué cosa?" },
      { de: "g", texto: "Que hace unos meses no te conocía… y ahora no me imagino un día sin hablarte" },
      { de: "p", texto: "Awww" },
      { de: "g", texto: "Gracias por responder ese snap, de verdad" },
      { de: "g", texto: "Fue la mejor casualidad de mi vida" },
      { de: "p", texto: "A mí también me gustó" },
      { de: "g", texto: "Oye…" },
      { de: "g", texto: "Mañana tengo una sorpresa para ti" },
      { de: "p", texto: "¿¿Qué es??" },
      { de: "g", texto: "Jajaja no te puedo decir" },
      { de: "g", texto: "Solo te digo que la hice con todo mi corazón" },
      { de: "g", texto: "Mañana abre el día 24" },
      { de: "p", texto: "No sé si voy a poder esperar" },
      { de: "g", texto: "Te amo, Paula" },
      { de: "p", texto: "Yo massss" },
      { de: "s", texto: "Gabriel te dejó una sorpresa que se abre mañana" }
    ]
  },
  24: {
    tipo: "carta",
    titulo: "",
    parrafos: [
      "Paula, escribo esta pequeña carta para decirte lo mucho que te amo.",
      "Te conocí en un momento de mi vida en el que no esperaba conocer a nadie; me había dado por vencido en buscar el amor. Pero un día (7 de septiembre de 2026) tú me respondiste un snap y empezamos a hablar y, poco a poco, a conocernos. Y aunque haya sido muy random por Snap, hoy le quiero dar gracias a Dios de que todo haya pasado como pasó.",
      "Aunque ciertamente no sabemos cómo será nuestro futuro, quiero darte las gracias a ti también, por permitirme conocer a una mujer amable, cariñosa, generosa, humilde, resiliente, divertida… y si sigo, me voy a seguir quedando corto para la increíble persona que eres.",
      "Eso siempre tenlo presente: nunca olvides lo grandiosa que eres.",
      "Feliz Navidad, mi amor. Te amo ❤️"
    ],
    firma: "Gabriel"
  },
  25: { tipo: "cancion", titulo: "¡Feliz Navidad, mi amor!", cancion: "Taste", artista: "", audio: "Taste.m4a", texto: "Por último, te regalo tu canción favorita. Te amo" }
};
