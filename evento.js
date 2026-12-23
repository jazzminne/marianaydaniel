// ============================================================
//  BODA · Encaje
//  Todo lo personalizable está aquí. El diseño no se toca.
//  (Nombres, fecha, lugares y fotos son DATOS DE EJEMPLO.)
// ============================================================
window.EVENTO = {
  id: "mariana-y-daniel",               // igual que el nombre de la carpeta
  novios: ["Mariana", "Daniel"],

  // Fecha con zona horaria (Jalisco: -06:00)
  inicio: "2027-07-17T16:00:00-06:00",
  fin: "2027-07-18T01:00:00-06:00",
  fechaTexto: "Sábado 17 de julio de 2027",
  confirmarAntesDe: "15 de junio",

  // Fotos: de Unsplash (ejemplo) o archivos propios, p. ej. "fotos/portada.jpg"
  fotos: {
    fondo: "photo-1796118553239-605febcb37dc",
    retrato: "photo-1720949442277-fa067a81a258",
    cierre: "photo-1796118553239-605febcb37dc",
  },

  saludo: "Queridos familiares y amigos",
  mensaje: "Te invitamos a celebrar nuestra boda. Nos hará muy felices compartir contigo este día tan especial.",

  // Galería de los novios: 4 fotos verticales. Para quitarla, deja "fotos" vacío: []
  galeria: {
    titulo: "Nuestros momentos",
    fotos: [
      "photo-1764269713275-9fea9f0d91c8",
      "photo-1649183424680-464747a8e43d",
      "photo-1606216836549-f60d04e4a20b",
      "photo-1764269714315-8e031f7b65bb",
    ],
  },

  lugar: { nombre: "Palacio Los Laureles" },
  direccion: "Camino Real 450,\nZapopan, Jalisco",
  mapa: "",                             // link de Google Maps; vacío = busca la dirección de arriba

  programa: [
    { hora: "4:00 PM", titulo: "Recepción de invitados", texto: "Con un cóctel en el jardín" },
    { hora: "5:00 PM", titulo: "Ceremonia", texto: "Al aire libre" },
    { hora: "6:30 PM", titulo: "Banquete", texto: "En el salón principal" },
    { hora: "9:00 PM", titulo: "Baile", texto: "Hasta la 1:00 AM" },
  ],

  // Para quitar esta sección, borra el bloque.
  vestimenta: {
    texto: "Preparamos esta fiesta con mucho cariño. Nos encantaría que tu atuendo formal acompañe los colores de nuestra boda.",
    colores: ["#6d7446", "#4c2f1c", "#ab9075", "#cdc1b8"],
    nota: "Aquí tienes algunas ideas.",
    ideas: [
      "photo-1596783047904-4000addd05cd",
      "photo-1618800483276-50e1fd3a72d6",
      "photo-1725044546614-e26aa17c0bee",
      "photo-1706816997334-c51bcd0f52e0",
      "photo-1771896672835-e1b9b14527a0",
    ],
  },

  detalles: [
    { titulo: "Regalos", texto: "Tu compañía es nuestro mejor regalo. Si quieres tener un detalle con nosotros, habrá un cofre para sobres que nos ayudará con la luna de miel." },
    { titulo: "Flores", texto: "Si pensabas traernos un ramo, cámbialo por un cachito de lotería. ¡Quizá tengamos suerte!" },
  ],

  // Preguntas extra en la confirmación
  bebidas: ["Vino tinto", "Vino blanco", "Tequila", "Mezcal", "Cerveza", "Sin alcohol"],

  despedida: "Con cariño, te esperamos",

  // Sin link personal, ¿cuántos acompañantes puede poner alguien?
  maxAcompanantesGeneral: 3,
  // Dirección del guardado de respuestas (ver CONECTAR-GOOGLE-SHEETS.md).
  // Vacío = demostración: se guardan solo en este navegador.
  rsvpEndpoint: "",

  // INVITADOS · su link: .../mariana-y-daniel/?i=CODIGO
  invitados: [
    { codigo: "p5n2", nombre: "Familia Pérez", lugares: 4, telefono: "" },
    { codigo: "r8d4", nombre: "Tía Rosa",      lugares: 1, telefono: "" },
    { codigo: "h3w9", nombre: "Carlos y Ana",  lugares: 2, telefono: "" },
  ],
};
