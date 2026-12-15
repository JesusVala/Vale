// ============================================================
// CONTENIDO EDITABLE — casi todo el texto de la página vive aquí.
// Ver "Cómo editar el contenido" en README.md.
// ============================================================

const LINKEDIN = "https://www.linkedin.com/in/valeria-pst-368641420/";

// Portada: dos líneas del título y las notas adhesivas (arrastrables).
// Cada nota: [texto, tono ("butter" o "blush"), rotación en grados]. Se acomodan solas (hasta 3 posiciones).
export const HERO = {
  line1: "Ajustar para",
  line2: "incluir",
  notes: [
    ["mi enfoque:\nsistémico familiar", "butter", 5],
    ["niñas, niños y adolescentes ♥", "blush", -4],
    ["inclusión y\ndiversidad ✿", "butter", 3],
  ],
};

// 01 — Acerca de mí
export const ABOUT = {
  title: "Hola, soy Valeria.",
  lead: "Soy psicóloga con orientación en el ámbito educativo, con experiencia formativa en el acompañamiento de niñas, niños y adolescentes.",
  cols: [
    "Mi formación se ha centrado en favorecer los procesos de aprendizaje y desarrollo mediante el acompañamiento psicológico, la identificación de necesidades educativas y la aplicación de instrumentos de evaluación.",
    "Tengo especial interés en la inclusión y en la creación de espacios que reconozcan la diversidad y promuevan el desarrollo integral.",
  ],
};

// 02 — Currículum. Cada fila: [fecha, título, descripción]. Agrega o quita bloques y filas libremente.
export const CV = [
  { title: "Formación", rows: [
    ["2022 — 2026", "Licenciatura en Psicología", "Universidad de Guadalajara. Egresada en noviembre de 2026."],
  ] },
  { title: "Prácticas profesionales", rows: [
    ["Sep — Nov 2025", "Terapia a adolescentes de bachillerato", "Ámbito clínico, bajo el enfoque sistémico."],
    ["Ene — May 2026", "Taller especializado para jóvenes", "Psicología social, con Youth México y UNICEF en una institución Colmena."],
    ["Ago — Nov 2026", "Psicoeducación: Espacios 100% Libres de Humo", "Programa de Espacios 100% Libres de Humo de Tabaco y Emisiones del CUCS."],
    ["Ago — Nov 2026", "Taller para docentes del CUCEA", "Diseño de un taller enfocado en inclusión educativa."],
  ] },
  { title: "Experiencia formativa", rows: [ // fecha vacía a propósito
    ["", "Intervención en instituciones educativas", "Unidades didácticas para estudiantes con necesidades educativas especiales."],
    ["", "Acompañamiento a estudiantes", "Apoyo en situaciones de crisis."],
    ["", "Evaluación psicológica", "Aplicación e interpretación de diversos instrumentos de evaluación."],
  ] },
];
export const SKILLS_TITLE = "Áreas de trabajo";
export const SKILLS = [
  "Inclusión educativa", "Atención a la diversidad", "Niñez y adolescencia", "Enfoque sistémico",
  "Psicoeducación", "Primeros auxilios psicológicos", "Evaluación psicológica",
];

// 03 — Certificaciones
export const CERTS_INTRO = "A lo largo de mi formación profesional he complementado mis conocimientos mediante diversos cursos y certificaciones en áreas como primeros auxilios psicológicos, inclusión educativa y atención a la diversidad, entre otros temas relacionados con la intervención y el acompañamiento psicológico.";

// Una entrada por certificado; todas se muestran juntas en la página Certificaciones.
//   title  → nombre del curso (se ve en la polaroid)
//   kind   → tipo de documento: Curso, Constancia, Diploma, Taller…
//   detail → institución y año (opcional)
//   img    → ruta de la imagen, p. ej. "/certificaciones/primeros-auxilios.jpg" (archivo en public/certificaciones/)
//   seed   → solo mientras no haya `img`: foto de relleno
// TODO: los títulos y tipos son de relleno; reemplázalos por los certificados reales.
export const PHOTOS = [
  { title: "Primeros auxilios psicológicos", kind: "Curso", detail: "", seed: "ink1" },
  { title: "Inclusión educativa", kind: "Constancia", detail: "", seed: "weather" },
  { title: "Atención a la diversidad", kind: "Curso", detail: "", seed: "opening" },
  { title: "Intervención y acompañamiento", kind: "Constancia", detail: "", seed: "palette" },
  { title: "Intervención en crisis", kind: "Taller", detail: "", seed: "heart" },
  { title: "Necesidades educativas especiales", kind: "Curso", detail: "", seed: "print" },
  { title: "Diversidad en el aula", kind: "Constancia", detail: "", seed: "hang" },
  { title: "Acompañamiento psicológico", kind: "Curso", detail: "", seed: "tuft" },
  { title: "Contención emocional", kind: "Constancia", detail: "", seed: "window" },
  { title: "Estrategias de inclusión", kind: "Taller", detail: "", seed: "wall" },
  { title: "Espacios diversos", kind: "Curso", detail: "", seed: "blush" },
  { title: "Evaluación e intervención", kind: "Constancia", detail: "", seed: "sketch" },
];
// Notas adhesivas del tablero (se intercalan entre las certificaciones)
export const NOTES = [
  "psst: cada curso es una herramienta más para acompañar",
  "sigo aprendiendo ♥",
];
export const photoSrc = (p, w, h) => p.img || `https://picsum.photos/seed/${p.seed}/${w}/${h}`;

// 04 — Contacto
export const CONTACT = {
  title: "Hablemos.",
  text: "Colaboraciones, talleres y proyectos de inclusión educativa. Escríbeme por LinkedIn; respondo en menos de una semana.",
  button: "Conectar en LinkedIn",
  href: LINKEDIN,
};

// Enlaces secundarios al pie del menú lateral: [texto, url]
// TODO: el PDF aún no existe; guárdalo como public/cv.pdf y el enlace funcionará.
export const LINKS_MORE = [["LinkedIn", LINKEDIN], ["CV (PDF)", "/cv.pdf"]];
