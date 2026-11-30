const PERIODICIDADES = ["Mensual", "Trimestral", "Semestral", "Anual"];

const DIRECCIONES_IPOSTEL = [
  "Dirección de Gestión Operativa",
  "Dirección de Gestión Postal",
  "Dirección de Gestión Comercial",
  "Dirección de Infraestructura",
  "Dirección de Planificación y Presupuesto",
  "Dirección de Tecnología de la Información",
  "Dirección de Administración y Finanzas",
  "Dirección de Recursos Humanos",
  "Consultoría Jurídica",
  "Oficina de Atención al Ciudadano",
  "Oficina de Auditoría Interna"
];

const FAMILIAS_21 = [
  { paso: 1, prefijo: "MER", titulo: "MER — Mercado y Estructura", unidadDef: "Nº Operadores", perDef: "Trimestral" },
  { paso: 2, prefijo: "INF", titulo: "INF — Infraestructura Postal", unidadDef: "Unidades (Nº)", perDef: "Trimestral" },
  { paso: 3, prefijo: "TRF", titulo: "TRF — Tráfico Postal Nacional", unidadDef: "Objetos (Nº)", perDef: "Mensual" },
  { paso: 4, prefijo: "INT", titulo: "INT — Tráfico Postal Internacional", unidadDef: "Objetos (Nº)", perDef: "Mensual" },
  { paso: 5, prefijo: "PAQ", titulo: "PAQ — Paquetería y E-Commerce", unidadDef: "Paquetes (Nº)", perDef: "Mensual" },
  { paso: 6, prefijo: "EXP", titulo: "EXP — Envíos Express y Courier", unidadDef: "Envíos (Nº)", perDef: "Mensual" },
  { paso: 7, prefijo: "CAL", titulo: "CAL — Calidad de Servicio y Tiempos", unidadDef: "Porcentaje (%)", perDef: "Mensual" },
  { paso: 8, prefijo: "COB", titulo: "COB — Cobertura y Capilaridad", unidadDef: "Porcentaje (%)", perDef: "Semestral" },
  { paso: 9, prefijo: "FIN", titulo: "FIN — Ingresos y Sostenibilidad Financiera", unidadDef: "Bs / USD", perDef: "Trimestral" },
  { paso: 10, prefijo: "TAR", titulo: "TAR — Tarifas y Regulación Económica", unidadDef: "Tarifa Promedio", perDef: "Trimestral" },
  { paso: 11, prefijo: "USU", titulo: "USU — Atención al Usuario y Reclamos", unidadDef: "Tasa × 10.000", perDef: "Mensual" },
  { paso: 12, prefijo: "SEG", titulo: "SEG — Seguridad Postal y Cadena de Custodia", unidadDef: "Incidentes (Nº)", perDef: "Mensual" },
  { paso: 13, prefijo: "ADU", titulo: "ADU — Operaciones Aduaneras y Fronterizas", unidadDef: "Despachos (Nº)", perDef: "Mensual" },
  { paso: 14, prefijo: "DIG", titulo: "DIG — Transformación Digital y Trazabilidad", unidadDef: "Porcentaje (%)", perDef: "Trimestral" },
  { paso: 15, prefijo: "FLO", titulo: "FLO — Flota Vehicular y Logística Terrestre", unidadDef: "Unidades (Nº)", perDef: "Mensual" },
  { paso: 16, prefijo: "RRH", titulo: "RRH — Talento Humano y Capacidad Operativa", unidadDef: "Trabajadores (Nº)", perDef: "Trimestral" },
  { paso: 17, prefijo: "BIE", titulo: "BIE — Bienes Nacionales y Patrimonio", unidadDef: "Activos (Nº)", perDef: "Semestral" },
  { paso: 18, prefijo: "AMB", titulo: "AMB — Sostenibilidad y Gestión Ambiental", unidadDef: "Indicador Ambiental", perDef: "Semestral" },
  { paso: 19, prefijo: "INN", titulo: "INN — Innovación y Nuevos Servicios Postales", unidadDef: "Servicios (Nº)", perDef: "Semestral" },
  { paso: 20, prefijo: "COO", titulo: "COO — Cooperación Internacional (UPU / UPUA)", unidadDef: "Convenios / Proyectos", perDef: "Semestral" },
  { paso: 21, prefijo: "GES", titulo: "GES — Gestión Institucional y Cumplimiento", unidadDef: "Porcentaje (%)", perDef: "Trimestral" }
];

const KPI_ESTRATEGICOS_15 = [
  { codigo: "OPV-EST-01", nombre: "Envíos postales totales", unidad: "Objetos (Nº)", perBase: "Mensual" },
  { codigo: "OPV-EST-02", nombre: "Variación interanual del tráfico", unidad: "Porcentaje (%)", perBase: "Mensual" },
  { codigo: "OPV-EST-03", nombre: "Paquetes movilizados", unidad: "Paquetes (Nº)", perBase: "Mensual" },
  { codigo: "OPV-EST-04", nombre: "Participación e-commerce en paquetería", unidad: "Porcentaje (%)", perBase: "Trimestral" },
  { codigo: "OPV-EST-05", nombre: "Envíos internacionales", unidad: "Objetos (Nº)", perBase: "Mensual" },
  { codigo: "OPV-EST-06", nombre: "Valor exportado vía postal", unidad: "USD / Bs", perBase: "Mensual" },
  { codigo: "OPV-EST-07", nombre: "Operadores activos", unidad: "Operadores (Nº)", perBase: "Trimestral" },
  { codigo: "OPV-EST-08", nombre: "Puntos postales operativos", unidad: "Puntos (Nº)", perBase: "Mensual" },
  { codigo: "OPV-EST-09", nombre: "Población con cobertura postal", unidad: "Porcentaje (%)", perBase: "Semestral" },
  { codigo: "OPV-EST-10", nombre: "Cobertura municipal", unidad: "Porcentaje (%)", perBase: "Semestral" },
  { codigo: "OPV-EST-11", nombre: "Tiempo medio de entrega nacional", unidad: "Días promedio", perBase: "Mensual" },
  { codigo: "OPV-EST-12", nombre: "Entregas dentro del plazo", unidad: "Porcentaje (%)", perBase: "Mensual" },
  { codigo: "OPV-EST-13", nombre: "Reclamos por 10.000 envíos", unidad: "Tasa × 10.000", perBase: "Mensual" },
  { codigo: "OPV-EST-14", nombre: "Ingresos del sector postal", unidad: "Bs / USD", perBase: "Trimestral" },
  { codigo: "OPV-EST-15", nombre: "Índice de Desarrollo Postal (IVDP)", unidad: "Escala 0–100", perBase: "Anual" }
];

function construirCatalogoCompleto() {
  const lista = KPI_ESTRATEGICOS_15.map(k => ({
    paso: 0,
    familia: "KPI Estratégicos",
    codigo: k.codigo,
    nombre: k.nombre,
    unidad: k.unidad,
    perBase: k.perBase
  }));

  FAMILIAS_21.forEach(fam => {
    for (let i = 1; i <= 10; i++) {
      const num = String(i).padStart(3, "0");
      lista.push({
        paso: fam.paso,
        familia: fam.titulo,
        codigo: `OPV-${fam.prefijo}-${num}`,
        nombre: `${fam.titulo.split("—")[1].trim()} — Indicador ${i}`,
        unidad: fam.unidadDef,
        perBase: fam.perDef
      });
    }
  });

  return lista;
}

const CATALOGO = construirCatalogoCompleto();
