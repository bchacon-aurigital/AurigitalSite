const MESES = [
  "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
  "JUL", "AGO", "SEPT", "OCT", "NOV", "DIC",
];

export function formatearFechaCorta(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${y}`;
}

const CATEGORIAS = {
  "diseno-ui-ux": "Diseño UI/UX",
  "desarrollo-web": "Desarrollo web",
  diseño: "Diseño",
  noticias: "Noticias de Aurigital",
};

export const nombreCategoria = (c) => CATEGORIAS[c] || c;
