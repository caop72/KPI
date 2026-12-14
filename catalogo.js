/**
 * CATALOGO.JS — Observatorio Estratégico Postal (IPOSTEL)
 * Parte 1 de 6: Cabecera, PERIODICIDADES y 15 KPIs Prioritarios (OPV-EST-01 a OPV-EST-15).
 * Total consolidado al completar las 6 partes: 225 Indicadores (15 KPIs + 210 por familia en 21 familias).
 */

const PERIODICIDADES = ["Mensual", "Trimestral", "Semestral", "Anual"];

const CATALOGO = [
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-01",
    "nombre": "Envíos postales totales",
    "unidad": "Objetos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma Macro: Admisión/Operación IPOSTEL + Control Entrega CNC + Operadores Privados (Sector Postal)"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-02",
    "nombre": "Variación interanual del tráfico",
    "unidad": "%",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cálculo Interanual sobre serie consolidada (IPOSTEL + Privados)"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-03",
    "nombre": "Paquetes movilizados",
    "unidad": "Paquetes",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma Macro: Paquetería IPOSTEL (Operativa/CNC) + Paquetería Privados (Sector Postal)"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-04",
    "nombre": "Participación e-commerce en paquetería",
    "unidad": "%",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cruce: Volumen e-commerce comercial / total paquetería (IPOSTEL y Sector)"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-05",
    "nombre": "Envíos internacionales",
    "unidad": "Objetos",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Flujos internacionales UPU/transfronterizos + Operación Centro Postal Internacional (CPI)"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-06",
    "nombre": "Valor exportado vía postal",
    "unidad": "USD / Bs",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Programa Exporta Fácil/MIPYMES + Declaraciones aduaneras CPI + Cooperación Internacional"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-07",
    "nombre": "Operadores activos (MRW, ZOOM, ETC)",
    "unidad": "Nº",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo: Registro y habilitación de operadores privados activos"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-08",
    "nombre": "Puntos postales operativos",
    "unidad": "Nº",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Oficinas activas prestando servicio + Capacidad física instalada + Verificación operativa"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-09",
    "nombre": "Población con cobertura postal",
    "unidad": "%",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cruce demográfico INE con cobertura física de red pública (IPOSTEL) y privada"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-10",
    "nombre": "Municipios con servicio postal",
    "unidad": "% / Nº",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Unión territorial: Municipios cubiertos por IPOSTEL + Municipios cubiertos por privados"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-11",
    "nombre": "Tiempo medio de entrega nacional",
    "unidad": "Días",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Medición punta a punta (admisión a entrega) sobre tiempos de tránsito operativos"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-12",
    "nombre": "Entregas dentro del plazo",
    "unidad": "%",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Auditoría de cumplimiento de plazos/SLA sobre entregas ejecutadas"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-13",
    "nombre": "Reclamos por 10.000 envíos",
    "unidad": "Tasa",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Tasa: Reclamos formales por cada 10.000 envíos admitidos"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-14",
    "nombre": "Ingresos del sector postal",
    "unidad": "Bs / USD",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Consolidación financiera: Ingresos IPOSTEL + Ingresos reportados por operadores privados"
  },
  {
    "paso": 0,
    "familia": "KPI Estratégicos",
    "codigo": "OPV-EST-15",
    "nombre": "Índice Venezolano de Desarrollo Postal",
    "unidad": "0-100",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Índice compuesto ponderado a partir de variables de red, tráfico, calidad y cobertura"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-001",
    "nombre": "Operadores postales registrados",
    "unidad": "Número total de operadores registrados en el período",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Privados habilitados + Operador público"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-002",
    "nombre": "Operadores postales activos",
    "unidad": "Operadores que reportan actividad efectiva",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Operadores privados activos + Operatividad IPOSTEL"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-003",
    "nombre": "Operadores públicos",
    "unidad": "Operadores de naturaleza pública",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Registro sectorial + Operación pública IPOSTEL"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-004",
    "nombre": "Operadores privados",
    "unidad": "Operadores de naturaleza privada",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-005",
    "nombre": "Operadores nacionales",
    "unidad": "Operadores con alcance nacional",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-006",
    "nombre": "Operadores internacionales",
    "unidad": "Operadores con servicios transfronterizos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-007",
    "nombre": "Operadores courier/express",
    "unidad": "Operadores de mensajería expresa/courier",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-008",
    "nombre": "Nuevas habilitaciones",
    "unidad": "Altas regulatorias del período",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-009",
    "nombre": "Cesos o suspensiones",
    "unidad": "Operadores que cesan o suspenden actividad",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo regulatorio"
  },
  {
    "paso": 1,
    "familia": "MER — Mercado y estructura",
    "codigo": "OPV-MER-010",
    "nombre": "Índice de concentración del mercado",
    "unidad": "Concentración por ingresos o envíos (HHI)",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cálculo HHI con datos de mercado sectorial"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-001",
    "nombre": "Oficinas postales totales",
    "unidad": "Total de oficinas y sucursales físicas",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma: Sedes IPOSTEL + Oficinas privados"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-002",
    "nombre": "Oficinas postales operativas",
    "unidad": "Oficinas que prestan servicio",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Oficinas operativas IPOSTEL + Privados"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-003",
    "nombre": "Agencias y puntos tercerizados",
    "unidad": "Puntos atendidos por terceros",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Puntos tercerizados y aliados comerciales"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-004",
    "nombre": "Centros de clasificación",
    "unidad": "Instalaciones dedicadas a clasificación",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Catastro físico de centros de clasificación"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-005",
    "nombre": "Centros de distribución",
    "unidad": "Instalaciones de distribución final",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Catastro físico de centros de distribución"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-006",
    "nombre": "Hubs logísticos",
    "unidad": "Centros nodales de intercambio",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Catastro físico de hubs logísticos"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-007",
    "nombre": "Oficinas de cambio internacional",
    "unidad": "Instalaciones de intercambio postal exterior",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Operación del Centro Postal Internacional (CPI)"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-008",
    "nombre": "Lockers y puntos automáticos",
    "unidad": "Puntos automatizados de entrega/retiro",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Plataforma automática TI + Ubicación física"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-009",
    "nombre": "Vehículos operativos",
    "unidad": "Flota activa para operaciones postales",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Flota activa operativa + Mantenimiento + Control"
  },
  {
    "paso": 2,
    "familia": "INF — Infraestructura postal",
    "codigo": "OPV-INF-010",
    "nombre": "Capacidad de procesamiento instalada",
    "unidad": "Capacidad nominal de objetos por hora/día",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Capacidad nominal operativa y física instalada"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-001",
    "nombre": "Población cubierta por servicios postales",
    "unidad": "Habitantes dentro del área efectiva de servicio",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cruce poblacional INE + Red sectorial"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-002",
    "nombre": "Porcentaje de población cubierta",
    "unidad": "Población cubierta / población total",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Porcentaje poblacional cubierto (Público + Privado)"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-003",
    "nombre": "Municipios con cobertura",
    "unidad": "Municipios con al menos un servicio postal activo",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Unión municipios IPOSTEL + Privados"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-004",
    "nombre": "Municipios sin cobertura",
    "unidad": "Municipios sin servicio postal activo",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Municipios sin cobertura pública ni privada"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-005",
    "nombre": "Parroquias atendidas",
    "unidad": "Parroquias con acceso efectivo",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Parroquias atendidas por red postal"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-006",
    "nombre": "Cobertura urbana",
    "unidad": "Población urbana cubierta",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cruce demográfico urbano + Red postal"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-007",
    "nombre": "Cobertura rural",
    "unidad": "Población rural cubierta",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cruce demográfico rural + Red postal"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-008",
    "nombre": "Distancia media al punto postal más cercano",
    "unidad": "Distancia promedio de población a punto postal",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Análisis geoespacial de proximidad a puntos"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-009",
    "nombre": "Población a menos de 5 km de un punto postal",
    "unidad": "Accesibilidad de proximidad",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Buffer geográfico <5 km de oficinas/puntos"
  },
  {
    "paso": 3,
    "familia": "COB — Cobertura y accesibilidad",
    "codigo": "OPV-COB-010",
    "nombre": "Índice de accesibilidad postal territorial",
    "unidad": "Índice compuesto de cobertura, distancia y oferta",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Índice compuesto territorial de accesibilidad"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-001",
    "nombre": "Objetos postales totales",
    "unidad": "Total de objetos admitidos/procesados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma Macro: Admisión/Entrega IPOSTEL + Privados"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-002",
    "nombre": "Cartas ordinarias",
    "unidad": "Cartas ordinarias movilizadas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Admisión operativa + Control entrega"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-003",
    "nombre": "Cartas certificadas/registradas",
    "unidad": "Correspondencia con registro o certificación",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Admisión certificada + Trazabilidad entrega"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-004",
    "nombre": "Documentos",
    "unidad": "Documentos movilizados fuera de categoría carta",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Admisión documentos + Control entrega"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-005",
    "nombre": "Encomiendas postales",
    "unidad": "Encomiendas movilizadas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Admisión encomiendas + Control entrega"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-006",
    "nombre": "Paquetes",
    "unidad": "Paquetes movilizados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma Macro: Paquetes IPOSTEL + Privados"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-007",
    "nombre": "Envíos express",
    "unidad": "Objetos bajo promesa acelerada",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Admisión express + Control entrega acelerada"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-008",
    "nombre": "Envíos nacionales",
    "unidad": "Objetos origen/destino Venezuela",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Tráfico nacional admitido y entregado"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-009",
    "nombre": "Envíos de importación",
    "unidad": "Objetos recibidos desde el exterior",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Despachos internacionales recibidos (UPU/CPI)"
  },
  {
    "paso": 4,
    "familia": "TRA — Tráfico postal",
    "codigo": "OPV-TRA-010",
    "nombre": "Envíos de exportación",
    "unidad": "Objetos despachados al exterior",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Despachos internacionales expedidos (UPU/CPI)"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-001",
    "nombre": "Paquetes nacionales entregados",
    "unidad": "Paquetes con origen/destino nacional entregados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Paquetes nacionales procesados y entregados"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-002",
    "nombre": "Paquetes internacionales recibidos",
    "unidad": "Paquetes internacionales de entrada",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Paquetes internacionales entrada (UPU/CPI)"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-003",
    "nombre": "Paquetes internacionales expedidos",
    "unidad": "Paquetes internacionales de salida",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Paquetes internacionales salida (UPU/CPI)"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-004",
    "nombre": "Peso total de paquetería",
    "unidad": "Peso agregado de paquetes",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Peso total admitido y movilizado"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-005",
    "nombre": "Peso promedio por paquete",
    "unidad": "Peso total / paquetes",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Relación peso total / cantidad paquetes"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-006",
    "nombre": "Entregas de última milla",
    "unidad": "Entregas realizadas en tramo final",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Ejecución operativa y control última milla"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-007",
    "nombre": "Entregas en primer intento",
    "unidad": "Entregas exitosas en primer intento",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Control efectividad en primer intento"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-008",
    "nombre": "Entregas same-day",
    "unidad": "Paquetes entregados el mismo día",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Control cumplimiento entrega mismo día"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-009",
    "nombre": "Entregas next-day",
    "unidad": "Paquetes entregados al día siguiente",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Diarios",
    "periodicidadTexto": "Diarios",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Control cumplimiento entrega día siguiente"
  },
  {
    "paso": 5,
    "familia": "PAQ — Paquetería y última milla",
    "codigo": "OPV-PAQ-010",
    "nombre": "Tasa de devoluciones de paquetes",
    "unidad": "Paquetes devueltos / paquetes admitidos",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "OFICINA DE ATENCIÓN AL CIUDADANO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "OFICINA DE ATENCIÓN AL CIUDADANO"
    ],
    "reglaConsolidacion": "Devoluciones operativas + Causales reclamo"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-001",
    "nombre": "Paquetes asociados a e-commerce",
    "unidad": "Paquetes identificados con compras electrónicas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Clientes e-commerce + Volumen procesado"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-002",
    "nombre": "Participación e-commerce en paquetería",
    "unidad": "Paquetes e-commerce / paquetes totales",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cruce paquetes e-commerce / paquetes totales"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-003",
    "nombre": "Crecimiento de paquetería e-commerce",
    "unidad": "Variación interanual",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Variación interanual segmento e-commerce"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-004",
    "nombre": "Comercios electrónicos usuarios de red postal",
    "unidad": "Empresas e-commerce con uso postal",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Empresas e-commerce en IPOSTEL y sector"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-005",
    "nombre": "MIPYMES usuarias de servicios postales",
    "unidad": "MIPYMES con envíos postales recurrentes",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "MIPYMES activas en IPOSTEL y sector"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-006",
    "nombre": "Órdenes e-commerce entregadas",
    "unidad": "Pedidos electrónicos entregados por redes postales",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Órdenes e-commerce procesadas y entregadas"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-007",
    "nombre": "Tasa de entregas e-commerce exitosas",
    "unidad": "Entregas e-commerce exitosas / intentos",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Efectividad de entrega e-commerce"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-008",
    "nombre": "Tasa de devolución e-commerce",
    "unidad": "Devoluciones / órdenes e-commerce",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Tasa devolución e-commerce por cliente/red"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-009",
    "nombre": "Tiempo medio de entrega e-commerce",
    "unidad": "Promedio desde admisión hasta entrega",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Tiempo punta a punta flujo e-commerce"
  },
  {
    "paso": 6,
    "familia": "ECM — Comercio electrónico postal",
    "codigo": "OPV-ECM-010",
    "nombre": "Índice de intensidad postal del e-commerce",
    "unidad": "Paquetes e-commerce por 100 habitantes/usuarios",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Índice per cápita de intensidad e-commerce"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-001",
    "nombre": "Tiempo medio de entrega nacional",
    "unidad": "Promedio admisión-entrega nacional",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Tiempo promedio nacional admisión-entrega"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-002",
    "nombre": "Tiempo medio local",
    "unidad": "Promedio de entrega dentro del mismo municipio",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Tiempo promedio entrega intramunicipal"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-003",
    "nombre": "Tiempo medio interurbano",
    "unidad": "Promedio entre municipios/estados",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Tiempo promedio entrega interurbana/estadal"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-004",
    "nombre": "Tiempo medio internacional",
    "unidad": "Promedio de flujo internacional",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Tiempo promedio flujo transfronterizo"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-005",
    "nombre": "Entregas dentro del plazo comprometido",
    "unidad": "Entregas en plazo / entregas totales",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cumplimiento SLA comprometido"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-006",
    "nombre": "Entregas D+1",
    "unidad": "Objetos entregados dentro de un día",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Entregas ejecutadas en D+1"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-007",
    "nombre": "Entregas D+2",
    "unidad": "Objetos entregados dentro de dos días",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Entregas ejecutadas en D+2"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-008",
    "nombre": "Envíos entregados en buen estado",
    "unidad": "Objetos sin daño / entregados",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Integridad física sin daños ni violaciones"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-009",
    "nombre": "Tasa de pérdidas",
    "unidad": "Objetos declarados perdidos / admitidos",
    "direccionBase": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Siniestros/pérdidas sobre total admitido"
  },
  {
    "paso": 7,
    "familia": "CAL — Calidad y confiabilidad",
    "codigo": "OPV-CAL-010",
    "nombre": "Índice de confiabilidad postal",
    "unidad": "Índice compuesto de plazo, integridad y trazabilidad",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Índice compuesto de confiabilidad postal"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-001",
    "nombre": "Objetos procesados por trabajador",
    "unidad": "Objetos procesados / personal operativo",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Volumen procesado / Plantilla operativa"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-002",
    "nombre": "Objetos procesados por oficina",
    "unidad": "Objetos / oficinas operativas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Volumen procesado / Oficinas físicas activas"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-003",
    "nombre": "Objetos procesados por hora",
    "unidad": "Productividad horaria de centros",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Diario",
    "periodicidadTexto": "Diario",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Productividad horaria en centros/turnos"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-004",
    "nombre": "Utilización de capacidad instalada",
    "unidad": "Volumen real / capacidad nominal",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Volumen real / Capacidad nominal instalada"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-005",
    "nombre": "Clasificación automatizada",
    "unidad": "Objetos clasificados automáticamente / total",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Procesamiento automatizado / Total objetos"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-006",
    "nombre": "Envíos con trazabilidad completa",
    "unidad": "Objetos con eventos end-to-end / total",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Envíos con lectura end-to-end en sistema"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-007",
    "nombre": "Tasa de incidencias operativas",
    "unidad": "Incidencias / 10.000 envíos",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Diario",
    "periodicidadTexto": "Diario",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Incidencias detectadas / 10.000 envíos"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-008",
    "nombre": "Reprocesamiento",
    "unidad": "Objetos que requieren reproceso / total",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Objetos reencaminados o reprocesados"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-009",
    "nombre": "Productividad de rutas",
    "unidad": "Entregas / ruta o jornada: (CANTIDAD DE ENTREGA POR RUTAS)",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Entregas promedio por ruta/jornada"
  },
  {
    "paso": 8,
    "familia": "OPE — Operaciones y productividad",
    "codigo": "OPV-OPE-010",
    "nombre": "Costo operativo por envío",
    "unidad": "Costos operativos / envíos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Gasto operativo total / Envíos procesados"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-001",
    "nombre": "Rutas postales activas",
    "unidad": "Rutas regulares de transporte/distribución",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Rutas activas planificadas y monitoreadas"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-002",
    "nombre": "Kilómetros de rutas postales",
    "unidad": "Longitud total de rutas activas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Kilometraje total de red troncal y capilar"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-003",
    "nombre": "Frecuencia media de despacho",
    "unidad": "Despachos promedio por ruta/semana",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Frecuencia semanal de despachos ejecutados"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-004",
    "nombre": "Nodos logísticos conectados",
    "unidad": "Nodos con intercambio postal activo",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Nodos logísticos con intercambio activo"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-005",
    "nombre": "Tiempo medio de transferencia entre nodos",
    "unidad": "Tiempo promedio de tránsito nodal",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Tiempos de tránsito entre nodos logísticos"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-006",
    "nombre": "Capacidad de almacenamiento",
    "unidad": "Capacidad física disponible",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Metros cuadrados/cúbicos disponibles almacén"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-007",
    "nombre": "Ocupación de almacenamiento",
    "unidad": "Uso / capacidad",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Porcentaje ocupación física de almacenes"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-008",
    "nombre": "Kilómetros recorridos por envío",
    "unidad": "Distancia de transporte / envíos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Distancia recorrida / Envíos transportados"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-009",
    "nombre": "Entregas por vehículo",
    "unidad": "Entregas / vehículos operativos",
    "direccionBase": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Entregas / Flota vehicular operativa (incl. motos)"
  },
  {
    "paso": 9,
    "familia": "LOG — Logística y red",
    "codigo": "OPV-LOG-010",
    "nombre": "Índice de eficiencia logística",
    "unidad": "Índice compuesto de costo, tiempo y capacidad",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Índice compuesto de eficiencia logística"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-001",
    "nombre": "Ingresos totales del sector",
    "unidad": "Ingresos consolidados del mercado postal",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Suma Macro: Ingresos IPOSTEL + Ingresos Privados"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-002",
    "nombre": "Ingresos de IPOSTEL",
    "unidad": "Ingresos postales del operador designado (CUANTO GENERA CADA OFICINA)",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Reporte directo: Ingresos propios IPOSTEL por oficina"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-003",
    "nombre": "Ingresos de operadores privados",
    "unidad": "Ingresos agregados privados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Ingresos consolidados de operadores privados"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-004",
    "nombre": "Ingreso por correspondencia",
    "unidad": "Ingresos por cartas/documentos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL correspondencia"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-005",
    "nombre": "Ingreso por paquetería",
    "unidad": "Ingresos por paquetes/encomiendas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL paquetería"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-006",
    "nombre": "Ingreso por mensajería express",
    "unidad": "Ingresos por servicios express",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL mensajería express"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-007",
    "nombre": "Ingreso medio por envío",
    "unidad": "Ingresos / envíos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Ingresos totales / Envíos totales"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-008",
    "nombre": "Costos operativos del sector",
    "unidad": "Costos asociados a prestación (CONTROL DE GASTOS)",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Suma Macro: Costos IPOSTEL + Costos Privados"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-009",
    "nombre": "Inversión anual",
    "unidad": "CAPEX e inversión de modernización",
    "direccionBase": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Reporte directo: Ejecución CAPEX/Inversión anual"
  },
  {
    "paso": 10,
    "familia": "FIN — Economía y finanzas",
    "codigo": "OPV-FIN-010",
    "nombre": "Valor agregado estimado del sector",
    "unidad": "Contribución económica estimada",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Cálculo macroeconómico valor agregado sectorial"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-001",
    "nombre": "Tarifa carta nacional básica",
    "unidad": "Precio del servicio básico de carta",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL carta"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-002",
    "nombre": "Tarifa paquete 1 kg nacional",
    "unidad": "Precio estándar paquete 1 kg",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL paquete 1kg"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-003",
    "nombre": "Tarifa paquete 5 kg nacional",
    "unidad": "Precio estándar paquete 5 kg",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL paquete 5kg"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-004",
    "nombre": "Tarifa express nacional",
    "unidad": "Precio estándar express",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL express"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-005",
    "nombre": "Tarifa internacional carta",
    "unidad": "Precio referencia internacional",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL int. carta"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-006",
    "nombre": "Tarifa internacional paquete",
    "unidad": "Precio referencia paquete exterior",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL int. paquete"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-007",
    "nombre": "Variación interanual de tarifas",
    "unidad": "Cambio de precios vs año anterior",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Variación interanual tarifas públicas y privadas"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-008",
    "nombre": "Índice de precios postales",
    "unidad": "Índice ponderado de tarifas",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Índice ponderado de tarifas postales"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-009",
    "nombre": "Asequibilidad postal básica",
    "unidad": "Tarifa básica / ingreso de referencia",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Relación tarifa básica / ingreso de referencia"
  },
  {
    "paso": 11,
    "familia": "PRE — Tarifas, precios y asequibilidad",
    "codigo": "OPV-PRE-010",
    "nombre": "Brecha tarifaria entre operadores",
    "unidad": "Dispersión de tarifa comparable",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Comparativa tarifas IPOSTEL vs operadores privados"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-001",
    "nombre": "Empleo directo postal",
    "unidad": "Personas empleadas directamente",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Suma Macro: Trabajadores IPOSTEL + Privados"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-002",
    "nombre": "Personal IPOSTEL",
    "unidad": "Trabajadores del operador designado",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Nómina activa IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-003",
    "nombre": "Personal privado",
    "unidad": "Trabajadores operadores privados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo: Empleo reportado por privados"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-004",
    "nombre": "Personal operativo",
    "unidad": "Trabajadores en funciones operativas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Personal operativo IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-005",
    "nombre": "Personal administrativo",
    "unidad": "Trabajadores en funciones administrativas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Personal administrativo IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-006",
    "nombre": "Carteros y repartidores",
    "unidad": "Personal de distribución final",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Carteros y repartidores IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-007",
    "nombre": "Conductores",
    "unidad": "Personal de transporte",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Conductores IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-008",
    "nombre": "Empleo femenino",
    "unidad": "Participación femenina en empleo postal",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Participación femenina IPOSTEL"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-009",
    "nombre": "Horas de capacitación",
    "unidad": "Horas formativas por trabajador",
    "direccionBase": "DIRECCIÓN DE GESTIÓN HUMANA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN HUMANA"
    ],
    "reglaConsolidacion": "Reporte directo: Horas de formación Escuela Postal/RRHH"
  },
  {
    "paso": 12,
    "familia": "RRH — Recursos humanos",
    "codigo": "OPV-RRH-010",
    "nombre": "Productividad laboral",
    "unidad": "Envíos o ingresos por trabajador",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN HUMANA",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN HUMANA",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Envíos o ingresos por trabajador activo"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-001",
    "nombre": "Usuarios personas naturales",
    "unidad": "Usuarios identificados/estimados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Cartera usuarios personas naturales"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-002",
    "nombre": "Usuarios empresariales",
    "unidad": "Empresas usuarias",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Cartera usuarios empresariales"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-003",
    "nombre": "Usuarios MIPYME",
    "unidad": "MIPYMES usuarias",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Cartera usuarios MIPYMES"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-004",
    "nombre": "Nivel de satisfacción general",
    "unidad": "Usuarios satisfechos / encuestados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "OFICINA DE ATENCIÓN AL CIUDADANO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "OFICINA DE ATENCIÓN AL CIUDADANO"
    ],
    "reglaConsolidacion": "Encuestas de satisfacción comercial y ciudadana"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-005",
    "nombre": "PQR recibidas",
    "unidad": "Peticiones, quejas y reclamos (CANTIDADES)",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "PQR recibidas en OAC + Incidencias en CNC"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-006",
    "nombre": "Reclamos por 10.000 envíos",
    "unidad": "Reclamos / envíos x 10.000",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Reclamos OAC / Volumen total envíos * 10.000"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-007",
    "nombre": "Tiempo medio de resolución",
    "unidad": "Promedio de días de respuesta",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Días promedio de cierre de PQR con soporte CNC"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-008",
    "nombre": "Reclamos resueltos en plazo",
    "unidad": "Resueltos en plazo / total",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Porcentaje de reclamos cerrados dentro de plazo"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-009",
    "nombre": "NPS postal",
    "unidad": "Promotores menos detractores",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Medición Net Promoter Score (NPS)"
  },
  {
    "paso": 13,
    "familia": "13USU — Usuarios, PQR y experiencia",
    "codigo": "OPV-USU-010",
    "nombre": "Índice de experiencia postal",
    "unidad": "Índice compuesto de satisfacción, acceso y resolución",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Índice compuesto de satisfacción y resolución"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-001",
    "nombre": "Operadores con Track & Trace",
    "unidad": "Operadores con trazabilidad electrónica",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Operadores con trazabilidad electrónica activa"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-002",
    "nombre": "Envíos trazables",
    "unidad": "Objetos con tracking / total",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Envíos con tracking electrónico / Total envíos"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-003",
    "nombre": "Oficinas digitalizadas",
    "unidad": "Oficinas con sistemas transaccionales en línea",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Oficinas operativas con sistema en línea"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-004",
    "nombre": "Operaciones digitales",
    "unidad": "Transacciones iniciadas/completadas digitalmente",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Transacciones iniciadas/completadas por canales dig."
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-005",
    "nombre": "Usuarios digitales",
    "unidad": "Usuarios de canales digitales",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Reporte directo: Usuarios registrados canales digitales"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-006",
    "nombre": "Pagos electrónicos",
    "unidad": "Transacciones pagadas digitalmente",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Transacciones pagadas electrónicamente / Total"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-007",
    "nombre": "Etiquetas digitales",
    "unidad": "Envíos con etiqueta generada electrónicamente",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Envíos con etiqueta electrónica / Total admitido"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-008",
    "nombre": "Integraciones API activas",
    "unidad": "APIs productivas con clientes/marketplaces",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Reporte directo: APIs productivas integradas"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-009",
    "nombre": "Eventos Track & Trace por envío",
    "unidad": "Promedio de eventos digitales por objeto",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Promedio de eventos de escaneo por envío"
  },
  {
    "paso": 14,
    "familia": "DIG — Digitalización y tecnología",
    "codigo": "OPV-DIG-010",
    "nombre": "Índice de madurez digital postal",
    "unidad": "Índice de capacidades digitales",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Reporte directo: Índice de madurez digital TI"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-001",
    "nombre": "Envíos internacionales de entrada",
    "unidad": "Objetos recibidos del exterior",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Objetos recibidos del exterior (UPU / CPI)"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-002",
    "nombre": "Envíos internacionales de salida",
    "unidad": "Objetos despachados al exterior",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Objetos despachados al exterior (UPU / CPI)"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-003",
    "nombre": "Países destino",
    "unidad": "Número de países con salida postal",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Países con intercambio postal activo de salida"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-004",
    "nombre": "Países origen",
    "unidad": "Número de países de origen",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Países con intercambio postal activo de entrada"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-005",
    "nombre": "Tiempo de despacho aduanero",
    "unidad": "Promedio entre arribo y liberación",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Tiempo arribo a liberación aduanera en CPI"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-006",
    "nombre": "Tiempo de exportación postal",
    "unidad": "Admisión hasta salida internacional",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Tiempo admisión nacional a embarque exterior"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-007",
    "nombre": "Tiempo de importación postal",
    "unidad": "Arribo hasta entrega destinatario",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Tiempo arribo al país a entrega destinatario"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-008",
    "nombre": "Tasa de retención aduanera",
    "unidad": "Objetos retenidos / internacionales",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Objetos retenidos en aduana / Total internacional"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-009",
    "nombre": "Valor declarado de exportación postal",
    "unidad": "Valor declarado de bienes enviados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Valor declarado bienes exportados (CPI / Exporta Fácil)"
  },
  {
    "paso": 15,
    "familia": "INT — Internacionalización y aduanas",
    "codigo": "OPV-INT-010",
    "nombre": "Índice de conectividad postal internacional",
    "unidad": "Índice de flujos, destinos y regularidad",
    "direccionBase": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Índice compuesto de conectividad internacional"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-001",
    "nombre": "Exportadores postales registrados",
    "unidad": "Usuarios habilitados para exportación postal",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Exportadores registrados y habilitados en red"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-002",
    "nombre": "Exportadores postales activos",
    "unidad": "Exportadores con operación en período",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Exportadores con operaciones efectivas en mes"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-003",
    "nombre": "Operaciones Exporta Fácil",
    "unidad": "Declaraciones/envíos del programa",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Declaraciones/envíos ejecutados Exporta Fácil"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-004",
    "nombre": "Valor exportado postalmente",
    "unidad": "Valor de bienes exportados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE RELACIONES INTERNACIONALES Y DE COOPERACIÓN"
    ],
    "reglaConsolidacion": "Valor USD/Bs exportado vía programa postal"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-005",
    "nombre": "Peso exportado postalmente",
    "unidad": "Peso agregado de exportación",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Peso total exportado en oficinas/CPI"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-006",
    "nombre": "MIPYMES exportadoras",
    "unidad": "MIPYMES con exportación postal",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "MIPYMES exportadoras atendidas en sector"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-007",
    "nombre": "Productos exportados",
    "unidad": "Categorías/SKU exportados",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Categorías/SKU exportados"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-008",
    "nombre": "Destinos de Exporta Fácil",
    "unidad": "Países receptores",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Reporte directo: Países destino Exporta Fácil"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-009",
    "nombre": "Exportaciones postales por estado",
    "unidad": "Valor/volumen territorializado",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Exportaciones desagregadas por estado/gerencia"
  },
  {
    "paso": 16,
    "familia": "EXP — Exporta Fácil y MIPYMES",
    "codigo": "OPV-EXP-010",
    "nombre": "Ticket medio de exportación postal",
    "unidad": "Valor exportado / operaciones",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
    ],
    "reglaConsolidacion": "Valor exportado / Cantidad operaciones"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-001",
    "nombre": "Operadores habilitados vigentes",
    "unidad": "Operadores con autorización vigente",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "CONSULTORÍA JURÍDICA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "CONSULTORÍA JURÍDICA"
    ],
    "reglaConsolidacion": "Operadores con habilitación legal vigente"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-002",
    "nombre": "Fiscalizaciones realizadas",
    "unidad": "Actuaciones de supervisión",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo: Inspecciones y fiscalizaciones"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-003",
    "nombre": "Incumplimientos detectados",
    "unidad": "Hallazgos regulatorios",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo: Hallazgos regulatorios detectados"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-004",
    "nombre": "Sanciones impuestas",
    "unidad": "Sanciones administrativas",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "CONSULTORÍA JURÍDICA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "CONSULTORÍA JURÍDICA"
    ],
    "reglaConsolidacion": "Procedimientos y sanciones administrativas"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-005",
    "nombre": "Tiempo medio de habilitación",
    "unidad": "Días entre solicitud y decisión",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Reporte directo: Días trámite de habilitación"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-006",
    "nombre": "Participación líder por envíos",
    "unidad": "Cuota del mayor operador",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Cuota de mercado por envíos del operador líder"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-007",
    "nombre": "Participación líder por ingresos",
    "unidad": "Cuota del mayor operador",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Cuota de mercado por ingresos del operador líder"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-008",
    "nombre": "HHI por envíos",
    "unidad": "Índice Herfindahl-Hirschman",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cálculo HHI concentración por envíos"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-009",
    "nombre": "HHI por ingresos",
    "unidad": "Índice Herfindahl-Hirschman",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cálculo HHI concentración por ingresos"
  },
  {
    "paso": 17,
    "familia": "REG — Regulación y competencia",
    "codigo": "OPV-REG-010",
    "nombre": "Índice de competencia postal",
    "unidad": "Índice compuesto de concentración, entradas y oferta",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Índice compuesto de competencia postal"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-001",
    "nombre": "Consumo energético postal",
    "unidad": "Energía usada por instalaciones",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Consumo energético instalaciones (IPOSTEL + Sector)"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-002",
    "nombre": "Consumo de combustible",
    "unidad": "Combustible usado por flota",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Consumo combustible flota operativa y administrativa"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-003",
    "nombre": "Emisiones estimadas de CO2e",
    "unidad": "Emisiones directas estimadas",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO"
    ],
    "reglaConsolidacion": "Cálculo emisiones CO2e por energía y combustible"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-004",
    "nombre": "Emisiones por envío",
    "unidad": "CO2e / envíos",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Emisiones CO2e / Total envíos movilizados"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-005",
    "nombre": "Vehículos de bajas emisiones",
    "unidad": "Vehículos eléctricos/híbridos",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Inventario flota eléctrica/híbrida operativa"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-006",
    "nombre": "Energía renovable",
    "unidad": "Participación renovable en consumo",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Reporte directo: Participación energía renovable"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-007",
    "nombre": "Embalajes reciclables",
    "unidad": "Uso de materiales reciclables",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Uso de insumos y embalajes reciclables"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-008",
    "nombre": "Residuos valorizados",
    "unidad": "Residuos reciclados/reutilizados",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": false,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Reporte directo: Gestión y reciclaje de residuos"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-009",
    "nombre": "Rutas optimizadas digitalmente",
    "unidad": "Rutas con optimización tecnológica",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Trimestral",
    "periodicidadTexto": "Trimestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Rutas con optimización algorítmica/digital"
  },
  {
    "paso": 18,
    "familia": "SOS — Sostenibilidad ambiental",
    "codigo": "OPV-SOS-010",
    "nombre": "Índice de sostenibilidad postal",
    "unidad": "Índice compuesto ambiental",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Índice compuesto de sostenibilidad ambiental"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-001",
    "nombre": "Instalaciones críticas identificadas",
    "unidad": "Nodos clasificados críticos",
    "direccionBase": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Mapeo de nodos críticos físicos y operativos"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-002",
    "nombre": "Instalaciones con plan de contingencia",
    "unidad": "Nodos críticos con plan vigente",
    "direccionBase": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Nodos críticos con plan de contingencia vigente"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-003",
    "nombre": "Disponibilidad de sistemas críticos",
    "unidad": "Tiempo disponible / total",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Diario (Tiempo Real)",
    "periodicidadTexto": "Diario (Tiempo Real)",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Uptime de plataformas críticas y ciberseguridad"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-004",
    "nombre": "Tiempo medio de recuperación",
    "unidad": "Tiempo para restaurar operación",
    "direccionBase": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "RTO: Tiempo de restauración tecnológica y operativa"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-005",
    "nombre": "Rutas alternativas disponibles",
    "unidad": "Rutas con alternativa viable",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Rutas alternas de contingencia validadas"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-006",
    "nombre": "Redundancia de centros críticos",
    "unidad": "Centros con respaldo operacional",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
    ],
    "reglaConsolidacion": "Centros operativos con respaldo físico/funcional"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-007",
    "nombre": "Cobertura de energía de respaldo",
    "unidad": "Instalaciones con UPS/generación",
    "direccionBase": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Plantas eléctricas y UPS operativos en sedes/TI"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-008",
    "nombre": "Simulacros de continuidad",
    "unidad": "Ejercicios realizados",
    "direccionBase": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Simulacros de continuidad ejecutados en red"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-009",
    "nombre": "Incidentes con afectación mayor",
    "unidad": "Eventos que superan umbral crítico",
    "direccionBase": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE SEGURIDAD POSTAL",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE SEGURIDAD POSTAL",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Incidentes mayores que afectan continuidad"
  },
  {
    "paso": 19,
    "familia": "RES — Resiliencia y continuidad",
    "codigo": "OPV-RES-010",
    "nombre": "Índice de resiliencia postal",
    "unidad": "Índice compuesto de continuidad y adaptación",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Índice compuesto de resiliencia postal"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-001",
    "nombre": "Puntos de acceso del servicio universal",
    "unidad": "Puntos que prestan servicios mínimos definidos",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Puntos habilitados que prestan Servicio Universal"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-002",
    "nombre": "Densidad de puntos de acceso",
    "unidad": "Puntos por 100.000 habitantes",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Puntos SPU por cada 100.000 habitantes"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-003",
    "nombre": "Densidad territorial de puntos",
    "unidad": "Puntos por 1.000 km²",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Puntos SPU por cada 1.000 km2"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-004",
    "nombre": "Frecuencia de recogida",
    "unidad": "Recogidas por punto/semana",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Frecuencia semanal de recogida en puntos SPU"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-005",
    "nombre": "Frecuencia de entrega",
    "unidad": "Días de entrega por semana",
    "direccionBase": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "perBase": "Semanal",
    "periodicidadTexto": "Semanal",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Días de entrega semanal en zonas SPU"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-006",
    "nombre": "Población rural con servicio universal",
    "unidad": "Población rural alcanzada",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Cobertura SPU en población rural"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-007",
    "nombre": "Asequibilidad del servicio universal",
    "unidad": "Tarifa básica / ingreso de referencia",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Asequibilidad tarifa SPU / ingreso referencia"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-008",
    "nombre": "Cumplimiento de calidad del servicio universal",
    "unidad": "Metas cumplidas / metas aplicables",
    "direccionBase": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Cumplimiento metas regulatorias de calidad SPU"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-009",
    "nombre": "Quejas del servicio universal",
    "unidad": "Quejas / 10.000 envíos SPU",
    "direccionBase": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "OFICINA DE ATENCIÓN AL CIUDADANO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Quejas SPU / 10.000 envíos SPU"
  },
  {
    "paso": 20,
    "familia": "SPU — Servicio universal e inclusión",
    "codigo": "OPV-SPU-010",
    "nombre": "Índice de inclusión postal",
    "unidad": "Índice de cobertura, asequibilidad y uso",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Semestral",
    "periodicidadTexto": "Semestral",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Índice compuesto de inclusión y SPU"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-001",
    "nombre": "IVDP nacional",
    "unidad": "Índice Venezolano de Desarrollo Postal",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cálculo nacional IVDP (4 pilares UPU)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-002",
    "nombre": "IVDP por estado",
    "unidad": "IVDP territorial estadal",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cálculo estadal IVDP (24 entidades)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-003",
    "nombre": "IVDP por municipio",
    "unidad": "IVDP territorial municipal",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "DIRECCIÓN DE GESTIÓN OPERATIVA"
    ],
    "reglaConsolidacion": "Cálculo municipal IVDP (335 municipios)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-004",
    "nombre": "Componente Confiabilidad",
    "unidad": "Subíndice Reliability",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
    ],
    "reglaConsolidacion": "Subíndice Reliability (plazos y calidad CNC)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-005",
    "nombre": "Componente Alcance",
    "unidad": "Subíndice Reach",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Subíndice Reach (alcance y conectividad)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-006",
    "nombre": "Componente Relevancia",
    "unidad": "Subíndice Relevance",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN COMERCIAL"
    ],
    "reglaConsolidacion": "Subíndice Relevance (demanda, paquetería, e-comm)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-007",
    "nombre": "Componente Resiliencia",
    "unidad": "Subíndice Resilience",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE SEGURIDAD POSTAL"
    ],
    "reglaConsolidacion": "Subíndice Resilience (continuidad y adaptación)"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-008",
    "nombre": "Índice de innovación postal",
    "unidad": "Adopción de tecnologías/nuevos servicios",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Índice adopción tecnológica y nuevos servicios"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-009",
    "nombre": "Índice de preparación e-commerce",
    "unidad": "Capacidad para atender comercio electrónico",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
    ],
    "reglaConsolidacion": "Capacidad comercial y tecnológica e-commerce"
  },
  {
    "paso": 21,
    "familia": "IVD — Desarrollo, innovación y prospectiva",
    "codigo": "OPV-IVD-010",
    "nombre": "Brecha de desarrollo postal territorial",
    "unidad": "Diferencia entre máximo y mínimo IVDP territorial",
    "direccionBase": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "perBase": "Anual",
    "periodicidadTexto": "Anual",
    "esMultidireccion": true,
    "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
    "corresponsables": [
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "direccionesReportantes": [
      "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
    ],
    "reglaConsolidacion": "Brecha territorial entre máximo y mínimo IVDP"
  },
  {
    "codigo": "COM-VTA-01",
    "nombre": "Facturación comercial corporativa acumulada",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "periodicidadTexto": "Mensual",
    "unidad": "Bs.",
    "formula": "Sumatoria de montos facturados a clientes corporativos en el período",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-VTA-02",
    "nombre": "Índice de efectividad de cobranza y recuperación de cartera",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "%",
    "formula": "(Monto efectivamente cobrado y conciliado / Monto total facturado en el período) × 100",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-VTA-03",
    "nombre": "Tasa de captación y crecimiento de cartera corporativa activa",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "%",
    "formula": "[(Clientes activos al cierre - Clientes activos al inicio) / Clientes activos al inicio] × 100",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-VTA-04",
    "nombre": "Índice de formalización contractual",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "%",
    "formula": "(Contratos suscritos por ambas partes / Total de clientes corporativos en cartera activa) × 100",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IPOS-01",
    "nombre": "Volumen de envíos admitidos IPOSPLUS",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Envíos",
    "formula": "Total de envíos admitidos IPOSPLUS por entidad federal en el período",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IPOS-02",
    "nombre": "Peso movilizado IPOSPLUS",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "kg",
    "formula": "Total de kilogramos transportados por entidad federal en envíos IPOSPLUS",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IPOS-03",
    "nombre": "Ingresos generados por servicio IPOSPLUS",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs. (ref. USD BCV)",
    "formula": "Sumatoria de ingresos facturados por envíos IPOSPLUS (Bs. y equivalente en USD a tasa BCV)",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IPOS-04",
    "nombre": "Promedio por envío IPOSPLUS",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs. / envío",
    "formula": "Ingresos totales IPOSPLUS / Total de envíos IPOSPLUS comercializados",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-DIST-01",
    "nombre": "Operaciones logísticas del servicio de distribución nacional",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Operaciones",
    "formula": "Número de operaciones logísticas de distribución nacional ejecutadas en el período",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-DIST-02",
    "nombre": "Ingresos del servicio de distribución nacional",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs.",
    "formula": "Monto total facturado por operaciones del servicio de distribución nacional",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-FIL-01",
    "nombre": "Volumen de ventas filatélicas",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Piezas",
    "formula": "Total de piezas filatélicas comercializadas a nivel nacional en el período",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-FIL-02",
    "nombre": "Ingresos por ventas filatélicas",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs.",
    "formula": "Monto total recaudado por comercialización filatélica a nivel nacional",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-FIL-03",
    "nombre": "Ejecución de emisiones conmemorativas y alianzas institucionales",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Proyectos / Mesas",
    "formula": "Número de proyectos de emisión filatélica estructurados y mesas técnicas consolidadas",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-MKT-01",
    "nombre": "Ejecución de estudios comparativos de mercado y benchmarking tarifario",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Estudios",
    "formula": "Número de estudios técnicos de mercado, competencia y estructura de costos elaborados y presentados",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-SIS-01",
    "nombre": "Comercialización de servicios digitales (SISPVEN)",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Trámites / Telegramas",
    "formula": "Total de servicios digitales (telegramas y trámites en línea) comercializados vía plataforma SISPVEN",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IMP-01",
    "nombre": "Órdenes de producción ejecutadas en Imprenta Postal",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Órdenes",
    "formula": "Total de órdenes de producción ejecutadas (internas y externas) en Imprenta Postal",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-IMP-02",
    "nombre": "Ingresos por facturación de Imprenta Postal",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs.",
    "formula": "Facturación generada por Imprenta Postal según Catálogo de Productos y Servicios",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
  {
    "codigo": "COM-CON-01",
    "nombre": "Facturación comercial total consolidada",
    "familia": "COM — Gestión Comercial",
    "direccionBase": "DIRECCIÓN DE GESTIÓN COMERCIAL",
    "perBase": "Mensual",
    "unidad": "Bs.",
    "formula": "Ingresos Filatelia + Ingresos Distribución Nacional + Ingresos IPOSPLUS + Facturación Corporativa + Servicios Digitales + Ingresos Imprenta Postal",
    "esEstrategico": false,
    "fuenteRespaldo": "Memorando DGC/N°588/2026 (02/12/2026)"
  },
// =========================================================================
  // #region CONSULTORÍA JURÍDICA
  // =========================================================================
  {
    paso: 1,
    codigo: "OPV-JUR-001",
    nombre: "Tasa de cumplimiento regulatorio (UPU y ente nacional)",
    familia: "Cumplimiento Normativo y Regulación Postal",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: true
  },
  {
    paso: 1,
    codigo: "OPV-JUR-002",
    nombre: "Porcentaje de auditorías regulatorias aprobadas sin hallazgos",
    familia: "Cumplimiento Normativo y Regulación Postal",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Trimestral",
    periodicidadTexto: "Trimestral",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  {
    paso: 1,
    codigo: "OPV-JUR-003",
    nombre: "Tiempo medio de ciclo de revisión de contratos",
    familia: "Gestión Contractual y Adquisiciones",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "Días",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  {
    paso: 1,
    codigo: "OPV-JUR-004",
    nombre: "Tasa de renovaciones contractuales a tiempo",
    familia: "Gestión Contractual y Adquisiciones",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: true
  },
  {
    paso: 1,
    codigo: "OPV-JUR-005",
    nombre: "Tasa de resolución extrajudicial de conflictos",
    familia: "Litigios, Reclamaciones e Indemnizaciones",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  {
    paso: 1,
    codigo: "OPV-JUR-006",
    nombre: "Tasa de éxito en litigios (judiciales y administrativos)",
    familia: "Litigios, Reclamaciones e Indemnizaciones",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Trimestral",
    periodicidadTexto: "Trimestral",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: true
  },
  {
    paso: 1,
    codigo: "OPV-JUR-007",
    nombre: "Índice de recuperación de cartera y daños",
    familia: "Litigios, Reclamaciones e Indemnizaciones",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Trimestral",
    periodicidadTexto: "Trimestral",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  {
    paso: 1,
    codigo: "OPV-JUR-008",
    nombre: "Tasa de cumplimiento de acuerdos de nivel de servicio (SLA)",
    familia: "Operación Interna y Eficiencia de la Consultoría",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  {
    paso: 1,
    codigo: "OPV-JUR-009",
    nombre: "Porcentaje de mitigación de riesgos legales críticos",
    familia: "Gestión Presupuestaria, Riesgos y Propiedad Intelectual",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Trimestral",
    periodicidadTexto: "Trimestral",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: true
  },
  {
    paso: 1,
    codigo: "OPV-JUR-010",
    nombre: "Tasa de protección de activos intangibles",
    familia: "Gestión Presupuestaria, Riesgos y Propiedad Intelectual",
    direccionBase: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    responsablePrincipal: "DIRECCIÓN DE CONSULTORÍA JURÍDICA",
    corresponsables: [],
    direccionesReportantes: [
      "DIRECCIÓN DE CONSULTORÍA JURÍDICA"
    ],
    esMultidireccion: false,
    perBase: "Semestral",
    periodicidadTexto: "Semestral",
    unidad: "%",
    reglaConsolidacion: "Reporte directo de consultoría jurídica",
    esEstrategico: false
  },
  
  // =========================================================================
  // #region DIRECCIÓN DE GESTIÓN COMUNICACIONAL
  // =========================================================================
  {
    codigo: "COM-001",
    nombre: "Tasa de cumplimiento del plan de medios y contenidos",
    familia: "Promoción de Servicios, Filatelia y Presupuesto",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: true
  },
  {
    codigo: "COM-002",
    nombre: "Tasa de cobertura en medios clave",
    familia: "Reputación, Marca y Medios (PR)",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: false
  },
  {
    codigo: "COM-003",
    nombre: "Índice de sentimiento de marca",
    familia: "Reputación, Marca y Medios (PR)",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: true
  },
  {
    codigo: "COM-004",
    nombre: "Tiempo de primera respuesta ante crisis",
    familia: "Comunicación de Crisis y Continuidad Operativa",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "Horas",
    esEstrategico: true
  },
  {
    codigo: "COM-005",
    nombre: "Tasa de reducción de consultas por desinformación",
    familia: "Comunicación de Crisis y Continuidad Operativa",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: false
  },
  {
    codigo: "COM-006",
    nombre: "Tasa de interacción (Engagement Rate)",
    familia: "Ecosistema Digital y Redes Sociales",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: false
  },
  {
    codigo: "COM-007",
    nombre: "Tiempo promedio de respuesta en canales sociales",
    familia: "Ecosistema Digital y Redes Sociales",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "Minutos",
    esEstrategico: false
  },
  {
    codigo: "COM-008",
    nombre: "Tráfico web referido desde campañas",
    familia: "Ecosistema Digital y Redes Sociales",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "N°",
    esEstrategico: false
  },
  {
    codigo: "COM-009",
    nombre: "Tasa de apertura de comunicaciones internas",
    familia: "Comunicación Interna y Cultura Organizacional",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Mensual",
    periodicidadTexto: "Mensual",
    unidad: "%",
    esEstrategico: false
  },
  {
    codigo: "COM-010",
    nombre: "Alcance e impacto de lanzamientos filatélicos",
    familia: "Promoción de Servicios, Filatelia y Presupuesto",
    direccionBase: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    responsablePrincipal: "DIRECCIÓN DE GESTIÓN COMUNICACIONAL",
    perBase: "Trimestral",
    periodicidadTexto: "Trimestral",
    unidad: "N°",
    esEstrategico: false
  }
];
