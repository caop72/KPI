/**
- CATALOGO.JS — Observatorio Estratégico Postal (IPOSTEL)
- Estructura consolidada: 15 KPIs Prioritarios + 210 Indicadores (21 familias x 10) = 225 Indicadores.
- Incluye responsables principales, corresponsables, reglas de consolidación y modo multidirección.
 */
window.CATALOGO_IPOSTEL = {
  "meta": {
    "institucion": "IPOSTEL",
    "unidad": "Observatorio Estratégico Postal",
    "version": "2026.2-CONSOLIDADO",
    "totalIndicadores": 225,
    "totalKpisPrioritarios": 15,
    "totalCatalogoFamilia": 210,
    "indicadoresPorFamiliaEstandar": 10,
    "direccionesOmitidas": [
      "AUDITORÍA INTERNA",
      "DIRECCIÓN DE DESPACHO"
    ],
    "indicadoresMultidireccion": 180,
    "indicadoresUnicaDireccion": 45
  },
  "lineamientosConsolidacion": {
    "ventanaCargaMensualDias": 5,
    "reglaSumaMacro": "Cuando un indicador mide el sector postal nacional completo, se separan y suman los componentes: Operador Público (IPOSTEL) + Operadores Privados habilitados.",
    "reglaCrucesYIndices": "Cuando un indicador cruza volúmenes, tiempos, reclamaciones, cobertura territorial o índices compuestos (IVDP, HHI, SLA), cada Dirección aporta su insumo base y el Observatorio / Planificación consolida.",
    "reglaSinDuplicidad": "Se mantienen 15 KPIs Prioritarios y 210 indicadores en 21 familias (10 por familia, sin OPV-LOG-009-A), sumando 225 indicadores."
  },
  "kpisPrioritarios": [
    {
      "codigo": "OPV-EST-01",
      "indicador": "Envíos postales totales",
      "unidad": "Objetos",
      "frecuencia": "Mensual",
      "objetivo": "Mide la escala del mercado y su evolución",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "codigo": "OPV-EST-02",
      "indicador": "Variación interanual del tráfico",
      "unidad": "%",
      "frecuencia": "Mensual",
      "objetivo": "Detecta crecimiento o contracción",
      "esMultidireccion": true,
      "modoConsolidacion": "CALCULO_INTERANUAL_CONSOLIDADO",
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
      "codigo": "OPV-EST-03",
      "indicador": "Paquetes movilizados",
      "unidad": "Paquetes",
      "frecuencia": "Mensual",
      "objetivo": "Mide el segmento de mayor dinamismo",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "codigo": "OPV-EST-04",
      "indicador": "Participación e-commerce en paquetería",
      "unidad": "%",
      "frecuencia": "Trimestral",
      "objetivo": "Cuantifica la transformación digital de la demanda",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_PROPORCION_CONSOLIDADA",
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
      "codigo": "OPV-EST-05",
      "indicador": "Envíos internacionales",
      "unidad": "Objetos",
      "frecuencia": "Mensual",
      "objetivo": "Mide integración postal transfronteriza",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "codigo": "OPV-EST-06",
      "indicador": "Valor exportado vía postal",
      "unidad": "USD / Bs",
      "frecuencia": "Mensual",
      "objetivo": "Mide aporte al comercio y MIPYMES",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_EXPORTACION",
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
      "codigo": "OPV-EST-07",
      "indicador": "Operadores activos (MRW, ZOOM, ETC)",
      "unidad": "Nº",
      "frecuencia": "Trimestral",
      "objetivo": "Mide profundidad y formalización del mercado",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo: Registro y habilitación de operadores privados activos"
    },
    {
      "codigo": "OPV-EST-08",
      "indicador": "Puntos postales operativos",
      "unidad": "Nº",
      "frecuencia": "Mensual",
      "objetivo": "Mide capacidad física disponible",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "codigo": "OPV-EST-09",
      "indicador": "Población con cobertura postal",
      "unidad": "%",
      "frecuencia": "Semestral",
      "objetivo": "Mide inclusión y acceso",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "codigo": "OPV-EST-10",
      "indicador": "Municipios con servicio postal",
      "unidad": "% / Nº",
      "frecuencia": "Semestral",
      "objetivo": "Mide alcance territorial",
      "esMultidireccion": true,
      "modoConsolidacion": "UNION_TERRITORIAL",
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
      "codigo": "OPV-EST-11",
      "indicador": "Tiempo medio de entrega nacional",
      "unidad": "Días",
      "frecuencia": "Mensual",
      "objetivo": "Mide rapidez del servicio",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "codigo": "OPV-EST-12",
      "indicador": "Entregas dentro del plazo",
      "unidad": "%",
      "frecuencia": "Mensual",
      "objetivo": "Mide confiabilidad",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "codigo": "OPV-EST-13",
      "indicador": "Reclamos por 10.000 envíos",
      "unidad": "Tasa",
      "frecuencia": "Mensual",
      "objetivo": "Normaliza problemas por volumen",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
      "responsablePrincipal": "OFICINA DE ATENCIÓN AL CIUDADANO",
      "corresponsables": [
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "direccionesReportantes": [
        "OFICINA DE ATENCIÓN AL CIUDADANO",
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "reglaConsolidacion": "Tasa: Reclamos formales (Atención al Ciudadano) / Volumen envíos e incidencias (CNC)"
    },
    {
      "codigo": "OPV-EST-14",
      "indicador": "Ingresos del sector postal",
      "unidad": "Bs / USD",
      "frecuencia": "Trimestral",
      "objetivo": "Mide dimensión económica",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Suma Macro: Ingresos propios IPOSTEL (Adm. y Finanzas) + Ingresos Privados (Sector Postal)"
    },
    {
      "codigo": "OPV-EST-15",
      "indicador": "Índice Venezolano de Desarrollo Postal",
      "unidad": "0-100",
      "frecuencia": "Anual",
      "objetivo": "Sintetiza confiabilidad, alcance, relevancia y resiliencia",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "reglaConsolidacion": "Índice compuesto metodología UPU (2IPD) con insumos sectoriales e internacionales"
    }
  ],
  "catalogoPorFamilia": [
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-001",
      "indicador": "Operadores postales registrados",
      "unidad": "Número total de operadores registrados en el período",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_REGISTRO",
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
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-002",
      "indicador": "Operadores postales activos",
      "unidad": "Operadores que reportan actividad efectiva",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_ACTIVIDAD",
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
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-003",
      "indicador": "Operadores públicos",
      "unidad": "Operadores de naturaleza pública",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICA",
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
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-004",
      "indicador": "Operadores privados",
      "unidad": "Operadores de naturaleza privada",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-005",
      "indicador": "Operadores nacionales",
      "unidad": "Operadores con alcance nacional",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-006",
      "indicador": "Operadores internacionales",
      "unidad": "Operadores con servicios transfronterizos",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-007",
      "indicador": "Operadores courier/express",
      "unidad": "Operadores de mensajería expresa/courier",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-008",
      "indicador": "Nuevas habilitaciones",
      "unidad": "Altas regulatorias del período",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-009",
      "indicador": "Cesos o suspensiones",
      "unidad": "Operadores que cesan o suspenden actividad",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo regulatorio"
    },
    {
      "familia": "MER — Mercado y estructura",
      "codigoFamilia": "MER",
      "codigo": "OPV-MER-010",
      "indicador": "Índice de concentración del mercado",
      "unidad": "Concentración por ingresos o envíos (HHI)",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_MERCADO_HHI",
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
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-001",
      "indicador": "Oficinas postales totales",
      "unidad": "Total de oficinas y sucursales físicas",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-002",
      "indicador": "Oficinas postales operativas",
      "unidad": "Oficinas que prestan servicio",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-003",
      "indicador": "Agencias y puntos tercerizados",
      "unidad": "Puntos atendidos por terceros",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Puntos tercerizados y aliados comerciales"
    },
    {
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-004",
      "indicador": "Centros de clasificación",
      "unidad": "Instalaciones dedicadas a clasificación",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
      ],
      "reglaConsolidacion": "Catastro físico de centros de clasificación"
    },
    {
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-005",
      "indicador": "Centros de distribución",
      "unidad": "Instalaciones de distribución final",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
      ],
      "reglaConsolidacion": "Catastro físico de centros de distribución"
    },
    {
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-006",
      "indicador": "Hubs logísticos",
      "unidad": "Centros nodales de intercambio",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
      ],
      "reglaConsolidacion": "Catastro físico de hubs logísticos"
    },
    {
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-007",
      "indicador": "Oficinas de cambio internacional",
      "unidad": "Instalaciones de intercambio postal exterior",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN OPERATIVA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN OPERATIVA"
      ],
      "reglaConsolidacion": "Operación del Centro Postal Internacional (CPI)"
    },
    {
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-008",
      "indicador": "Lockers y puntos automáticos",
      "unidad": "Puntos automatizados de entrega/retiro",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_FISICO",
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
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-009",
      "indicador": "Vehículos operativos",
      "unidad": "Flota activa para operaciones postales",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "INF — Infraestructura postal",
      "codigoFamilia": "INF",
      "codigo": "OPV-INF-010",
      "indicador": "Capacidad de procesamiento instalada",
      "unidad": "Capacidad nominal de objetos por hora/día",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-001",
      "indicador": "Población cubierta por servicios postales",
      "unidad": "Habitantes dentro del área efectiva de servicio",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-002",
      "indicador": "Porcentaje de población cubierta",
      "unidad": "Población cubierta / población total",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-003",
      "indicador": "Municipios con cobertura",
      "unidad": "Municipios con al menos un servicio postal activo",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "UNION_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-004",
      "indicador": "Municipios sin cobertura",
      "unidad": "Municipios sin servicio postal activo",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "UNION_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-005",
      "indicador": "Parroquias atendidas",
      "unidad": "Parroquias con acceso efectivo",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "UNION_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-006",
      "indicador": "Cobertura urbana",
      "unidad": "Población urbana cubierta",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-007",
      "indicador": "Cobertura rural",
      "unidad": "Población rural cubierta",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-008",
      "indicador": "Distancia media al punto postal más cercano",
      "unidad": "Distancia promedio de población a punto postal",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-009",
      "indicador": "Población a menos de 5 km de un punto postal",
      "unidad": "Accesibilidad de proximidad",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "COB — Cobertura y accesibilidad",
      "codigoFamilia": "COB",
      "codigo": "OPV-COB-010",
      "indicador": "Índice de accesibilidad postal territorial",
      "unidad": "Índice compuesto de cobertura, distancia y oferta",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-001",
      "indicador": "Objetos postales totales",
      "unidad": "Total de objetos admitidos/procesados",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-002",
      "indicador": "Cartas ordinarias",
      "unidad": "Cartas ordinarias movilizadas",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-003",
      "indicador": "Cartas certificadas/registradas",
      "unidad": "Correspondencia con registro o certificación",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-004",
      "indicador": "Documentos",
      "unidad": "Documentos movilizados fuera de categoría carta",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-005",
      "indicador": "Encomiendas postales",
      "unidad": "Encomiendas movilizadas",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-006",
      "indicador": "Paquetes",
      "unidad": "Paquetes movilizados",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-007",
      "indicador": "Envíos express",
      "unidad": "Objetos bajo promesa acelerada",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-008",
      "indicador": "Envíos nacionales",
      "unidad": "Objetos origen/destino Venezuela",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-009",
      "indicador": "Envíos de importación",
      "unidad": "Objetos recibidos desde el exterior",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "TRA — Tráfico postal",
      "codigoFamilia": "TRA",
      "codigo": "OPV-TRA-010",
      "indicador": "Envíos de exportación",
      "unidad": "Objetos despachados al exterior",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-001",
      "indicador": "Paquetes nacionales entregados",
      "unidad": "Paquetes con origen/destino nacional entregados",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-002",
      "indicador": "Paquetes internacionales recibidos",
      "unidad": "Paquetes internacionales de entrada",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-003",
      "indicador": "Paquetes internacionales expedidos",
      "unidad": "Paquetes internacionales de salida",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-004",
      "indicador": "Peso total de paquetería",
      "unidad": "Peso agregado de paquetes",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-005",
      "indicador": "Peso promedio por paquete",
      "unidad": "Peso total / paquetes",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-006",
      "indicador": "Entregas de última milla",
      "unidad": "Entregas realizadas en tramo final",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-007",
      "indicador": "Entregas en primer intento",
      "unidad": "Entregas exitosas en primer intento",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-008",
      "indicador": "Entregas same-day",
      "unidad": "Paquetes entregados el mismo día",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-009",
      "indicador": "Entregas next-day",
      "unidad": "Paquetes entregados al día siguiente",
      "frecuencia": "Diarios",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "PAQ — Paquetería y última milla",
      "codigoFamilia": "PAQ",
      "codigo": "OPV-PAQ-010",
      "indicador": "Tasa de devoluciones de paquetes",
      "unidad": "Paquetes devueltos / paquetes admitidos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-001",
      "indicador": "Paquetes asociados a e-commerce",
      "unidad": "Paquetes identificados con compras electrónicas",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-002",
      "indicador": "Participación e-commerce en paquetería",
      "unidad": "Paquetes e-commerce / paquetes totales",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_PROPORCION_CONSOLIDADA",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-003",
      "indicador": "Crecimiento de paquetería e-commerce",
      "unidad": "Variación interanual",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CALCULO_INTERANUAL_CONSOLIDADO",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-004",
      "indicador": "Comercios electrónicos usuarios de red postal",
      "unidad": "Empresas e-commerce con uso postal",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-005",
      "indicador": "MIPYMES usuarias de servicios postales",
      "unidad": "MIPYMES con envíos postales recurrentes",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-006",
      "indicador": "Órdenes e-commerce entregadas",
      "unidad": "Pedidos electrónicos entregados por redes postales",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-007",
      "indicador": "Tasa de entregas e-commerce exitosas",
      "unidad": "Entregas e-commerce exitosas / intentos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-008",
      "indicador": "Tasa de devolución e-commerce",
      "unidad": "Devoluciones / órdenes e-commerce",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-009",
      "indicador": "Tiempo medio de entrega e-commerce",
      "unidad": "Promedio desde admisión hasta entrega",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "ECM — Comercio electrónico postal",
      "codigoFamilia": "ECM",
      "codigo": "OPV-ECM-010",
      "indicador": "Índice de intensidad postal del e-commerce",
      "unidad": "Paquetes e-commerce por 100 habitantes/usuarios",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-001",
      "indicador": "Tiempo medio de entrega nacional",
      "unidad": "Promedio admisión-entrega nacional",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-002",
      "indicador": "Tiempo medio local",
      "unidad": "Promedio de entrega dentro del mismo municipio",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-003",
      "indicador": "Tiempo medio interurbano",
      "unidad": "Promedio entre municipios/estados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-004",
      "indicador": "Tiempo medio internacional",
      "unidad": "Promedio de flujo internacional",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-005",
      "indicador": "Entregas dentro del plazo comprometido",
      "unidad": "Entregas en plazo / entregas totales",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-006",
      "indicador": "Entregas D+1",
      "unidad": "Objetos entregados dentro de un día",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-007",
      "indicador": "Entregas D+2",
      "unidad": "Objetos entregados dentro de dos días",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-008",
      "indicador": "Envíos entregados en buen estado",
      "unidad": "Objetos sin daño / entregados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-009",
      "indicador": "Tasa de pérdidas",
      "unidad": "Objetos declarados perdidos / admitidos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "CAL — Calidad y confiabilidad",
      "codigoFamilia": "CAL",
      "codigo": "OPV-CAL-010",
      "indicador": "Índice de confiabilidad postal",
      "unidad": "Índice compuesto de plazo, integridad y trazabilidad",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-001",
      "indicador": "Objetos procesados por trabajador",
      "unidad": "Objetos procesados / personal operativo",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_RRHH",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-002",
      "indicador": "Objetos procesados por oficina",
      "unidad": "Objetos / oficinas operativas",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-003",
      "indicador": "Objetos procesados por hora",
      "unidad": "Productividad horaria de centros",
      "frecuencia": "Diario",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-004",
      "indicador": "Utilización de capacidad instalada",
      "unidad": "Volumen real / capacidad nominal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-005",
      "indicador": "Clasificación automatizada",
      "unidad": "Objetos clasificados automáticamente / total",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-006",
      "indicador": "Envíos con trazabilidad completa",
      "unidad": "Objetos con eventos end-to-end / total",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-007",
      "indicador": "Tasa de incidencias operativas",
      "unidad": "Incidencias / 10.000 envíos",
      "frecuencia": "Diario",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-008",
      "indicador": "Reprocesamiento",
      "unidad": "Objetos que requieren reproceso / total",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-009",
      "indicador": "Productividad de rutas",
      "unidad": "Entregas / ruta o jornada: (CANTIDAD DE ENTREGA POR RUTAS)",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "OPE — Operaciones y productividad",
      "codigoFamilia": "OPE",
      "codigo": "OPV-OPE-010",
      "indicador": "Costo operativo por envío",
      "unidad": "Costos operativos / envíos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_OPERATIVO",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-001",
      "indicador": "Rutas postales activas",
      "unidad": "Rutas regulares de transporte/distribución",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-002",
      "indicador": "Kilómetros de rutas postales",
      "unidad": "Longitud total de rutas activas",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-003",
      "indicador": "Frecuencia media de despacho",
      "unidad": "Despachos promedio por ruta/semana",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-004",
      "indicador": "Nodos logísticos conectados",
      "unidad": "Nodos con intercambio postal activo",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-005",
      "indicador": "Tiempo medio de transferencia entre nodos",
      "unidad": "Tiempo promedio de tránsito nodal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-006",
      "indicador": "Capacidad de almacenamiento",
      "unidad": "Capacidad física disponible",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-007",
      "indicador": "Ocupación de almacenamiento",
      "unidad": "Uso / capacidad",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-008",
      "indicador": "Kilómetros recorridos por envío",
      "unidad": "Distancia de transporte / envíos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-009",
      "indicador": "Entregas por vehículo",
      "unidad": "Entregas / vehículos operativos",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "LOG — Logística y red",
      "codigoFamilia": "LOG",
      "codigo": "OPV-LOG-010",
      "indicador": "Índice de eficiencia logística",
      "unidad": "Índice compuesto de costo, tiempo y capacidad",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-001",
      "indicador": "Ingresos totales del sector",
      "unidad": "Ingresos consolidados del mercado postal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-002",
      "indicador": "Ingresos de IPOSTEL",
      "unidad": "Ingresos postales del operador designado (CUANTO GENERA CADA OFICINA)",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Reporte directo: Ingresos propios IPOSTEL por oficina"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-003",
      "indicador": "Ingresos de operadores privados",
      "unidad": "Ingresos agregados privados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PRIVADA",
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
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-004",
      "indicador": "Ingreso por correspondencia",
      "unidad": "Ingresos por cartas/documentos",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL correspondencia"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-005",
      "indicador": "Ingreso por paquetería",
      "unidad": "Ingresos por paquetes/encomiendas",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL paquetería"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-006",
      "indicador": "Ingreso por mensajería express",
      "unidad": "Ingresos por servicios express",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Reporte directo: Ingresos IPOSTEL mensajería express"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-007",
      "indicador": "Ingreso medio por envío",
      "unidad": "Ingresos / envíos",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_OPERATIVO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Ingresos totales / Envíos totales"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-008",
      "indicador": "Costos operativos del sector",
      "unidad": "Costos asociados a prestación (CONTROL DE GASTOS)",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-009",
      "indicador": "Inversión anual",
      "unidad": "CAPEX e inversión de modernización",
      "frecuencia": "Anual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN ADMINISTRATIVA Y FINANCIERA"
      ],
      "reglaConsolidacion": "Reporte directo: Ejecución CAPEX/Inversión anual"
    },
    {
      "familia": "FIN — Economía y finanzas",
      "codigoFamilia": "FIN",
      "codigo": "OPV-FIN-010",
      "indicador": "Valor agregado estimado del sector",
      "unidad": "Contribución económica estimada",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-001",
      "indicador": "Tarifa carta nacional básica",
      "unidad": "Precio del servicio básico de carta",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL carta"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-002",
      "indicador": "Tarifa paquete 1 kg nacional",
      "unidad": "Precio estándar paquete 1 kg",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL paquete 1kg"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-003",
      "indicador": "Tarifa paquete 5 kg nacional",
      "unidad": "Precio estándar paquete 5 kg",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL paquete 5kg"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-004",
      "indicador": "Tarifa express nacional",
      "unidad": "Precio estándar express",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL express"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-005",
      "indicador": "Tarifa internacional carta",
      "unidad": "Precio referencia internacional",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL int. carta"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-006",
      "indicador": "Tarifa internacional paquete",
      "unidad": "Precio referencia paquete exterior",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Tarifario vigente IPOSTEL int. paquete"
    },
    {
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-007",
      "indicador": "Variación interanual de tarifas",
      "unidad": "Cambio de precios vs año anterior",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CALCULO_INTERANUAL_CONSOLIDADO",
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
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-008",
      "indicador": "Índice de precios postales",
      "unidad": "Índice ponderado de tarifas",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-009",
      "indicador": "Asequibilidad postal básica",
      "unidad": "Tarifa básica / ingreso de referencia",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_COMERCIAL",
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
      "familia": "PRE — Tarifas, precios y asequibilidad",
      "codigoFamilia": "PRE",
      "codigo": "OPV-PRE-010",
      "indicador": "Brecha tarifaria entre operadores",
      "unidad": "Dispersión de tarifa comparable",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-001",
      "indicador": "Empleo directo postal",
      "unidad": "Personas empleadas directamente",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-002",
      "indicador": "Personal IPOSTEL",
      "unidad": "Trabajadores del operador designado",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Nómina activa IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-003",
      "indicador": "Personal privado",
      "unidad": "Trabajadores operadores privados",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo: Empleo reportado por privados"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-004",
      "indicador": "Personal operativo",
      "unidad": "Trabajadores en funciones operativas",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Personal operativo IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-005",
      "indicador": "Personal administrativo",
      "unidad": "Trabajadores en funciones administrativas",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Personal administrativo IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-006",
      "indicador": "Carteros y repartidores",
      "unidad": "Personal de distribución final",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Carteros y repartidores IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-007",
      "indicador": "Conductores",
      "unidad": "Personal de transporte",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Conductores IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-008",
      "indicador": "Empleo femenino",
      "unidad": "Participación femenina en empleo postal",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Participación femenina IPOSTEL"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-009",
      "indicador": "Horas de capacitación",
      "unidad": "Horas formativas por trabajador",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN HUMANA",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN HUMANA"
      ],
      "reglaConsolidacion": "Reporte directo: Horas de formación Escuela Postal/RRHH"
    },
    {
      "familia": "RRH — Recursos humanos",
      "codigoFamilia": "RRH",
      "codigo": "OPV-RRH-010",
      "indicador": "Productividad laboral",
      "unidad": "Envíos o ingresos por trabajador",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_RRHH",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-001",
      "indicador": "Usuarios personas naturales",
      "unidad": "Usuarios identificados/estimados",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Cartera usuarios personas naturales"
    },
    {
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-002",
      "indicador": "Usuarios empresariales",
      "unidad": "Empresas usuarias",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Cartera usuarios empresariales"
    },
    {
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-003",
      "indicador": "Usuarios MIPYME",
      "unidad": "MIPYMES usuarias",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Cartera usuarios MIPYMES"
    },
    {
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-004",
      "indicador": "Nivel de satisfacción general",
      "unidad": "Usuarios satisfechos / encuestados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_EXPERIENCIA",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-005",
      "indicador": "PQR recibidas",
      "unidad": "Peticiones, quejas y reclamos (CANTIDADES)",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PQR",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-006",
      "indicador": "Reclamos por 10.000 envíos",
      "unidad": "Reclamos / envíos x 10.000",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-007",
      "indicador": "Tiempo medio de resolución",
      "unidad": "Promedio de días de respuesta",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-008",
      "indicador": "Reclamos resueltos en plazo",
      "unidad": "Resueltos en plazo / total",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-009",
      "indicador": "NPS postal",
      "unidad": "Promotores menos detractores",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Medición Net Promoter Score (NPS)"
    },
    {
      "familia": "13USU — Usuarios, PQR y experiencia",
      "codigoFamilia": "13USU",
      "codigo": "OPV-USU-010",
      "indicador": "Índice de experiencia postal",
      "unidad": "Índice compuesto de satisfacción, acceso y resolución",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-001",
      "indicador": "Operadores con Track & Trace",
      "unidad": "Operadores con trazabilidad electrónica",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-002",
      "indicador": "Envíos trazables",
      "unidad": "Objetos con tracking / total",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-003",
      "indicador": "Oficinas digitalizadas",
      "unidad": "Oficinas con sistemas transaccionales en línea",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-004",
      "indicador": "Operaciones digitales",
      "unidad": "Transacciones iniciadas/completadas digitalmente",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_COMERCIAL",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-005",
      "indicador": "Usuarios digitales",
      "unidad": "Usuarios de canales digitales",
      "frecuencia": "Semestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
      ],
      "reglaConsolidacion": "Reporte directo: Usuarios registrados canales digitales"
    },
    {
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-006",
      "indicador": "Pagos electrónicos",
      "unidad": "Transacciones pagadas digitalmente",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_TECNICO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-007",
      "indicador": "Etiquetas digitales",
      "unidad": "Envíos con etiqueta generada electrónicamente",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-008",
      "indicador": "Integraciones API activas",
      "unidad": "APIs productivas con clientes/marketplaces",
      "frecuencia": "Semestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
      ],
      "reglaConsolidacion": "Reporte directo: APIs productivas integradas"
    },
    {
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-009",
      "indicador": "Eventos Track & Trace por envío",
      "unidad": "Promedio de eventos digitales por objeto",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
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
      "familia": "DIG — Digitalización y tecnología",
      "codigoFamilia": "DIG",
      "codigo": "OPV-DIG-010",
      "indicador": "Índice de madurez digital postal",
      "unidad": "Índice de capacidades digitales",
      "frecuencia": "Semestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN"
      ],
      "reglaConsolidacion": "Reporte directo: Índice de madurez digital TI"
    },
    {
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-001",
      "indicador": "Envíos internacionales de entrada",
      "unidad": "Objetos recibidos del exterior",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-002",
      "indicador": "Envíos internacionales de salida",
      "unidad": "Objetos despachados al exterior",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-003",
      "indicador": "Países destino",
      "unidad": "Número de países con salida postal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-004",
      "indicador": "Países origen",
      "unidad": "Número de países de origen",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_TRANSFRONTERIZA",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-005",
      "indicador": "Tiempo de despacho aduanero",
      "unidad": "Promedio entre arribo y liberación",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-006",
      "indicador": "Tiempo de exportación postal",
      "unidad": "Admisión hasta salida internacional",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-007",
      "indicador": "Tiempo de importación postal",
      "unidad": "Arribo hasta entrega destinatario",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-008",
      "indicador": "Tasa de retención aduanera",
      "unidad": "Objetos retenidos / internacionales",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-009",
      "indicador": "Valor declarado de exportación postal",
      "unidad": "Valor declarado de bienes enviados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_EXPORTACION",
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
      "familia": "INT — Internacionalización y aduanas",
      "codigoFamilia": "INT",
      "codigo": "OPV-INT-010",
      "indicador": "Índice de conectividad postal internacional",
      "unidad": "Índice de flujos, destinos y regularidad",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-001",
      "indicador": "Exportadores postales registrados",
      "unidad": "Usuarios habilitados para exportación postal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-002",
      "indicador": "Exportadores postales activos",
      "unidad": "Exportadores con operación en período",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-003",
      "indicador": "Operaciones Exporta Fácil",
      "unidad": "Declaraciones/envíos del programa",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-004",
      "indicador": "Valor exportado postalmente",
      "unidad": "Valor de bienes exportados",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_EXPORTACION",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-005",
      "indicador": "Peso exportado postalmente",
      "unidad": "Peso agregado de exportación",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-006",
      "indicador": "MIPYMES exportadoras",
      "unidad": "MIPYMES con exportación postal",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-007",
      "indicador": "Productos exportados",
      "unidad": "Categorías/SKU exportados",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Categorías/SKU exportados"
    },
    {
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-008",
      "indicador": "Destinos de Exporta Fácil",
      "unidad": "Países receptores",
      "frecuencia": "Mensual",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN COMERCIAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN COMERCIAL"
      ],
      "reglaConsolidacion": "Reporte directo: Países destino Exporta Fácil"
    },
    {
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-009",
      "indicador": "Exportaciones postales por estado",
      "unidad": "Valor/volumen territorializado",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "EXP — Exporta Fácil y MIPYMES",
      "codigoFamilia": "EXP",
      "codigo": "OPV-EXP-010",
      "indicador": "Ticket medio de exportación postal",
      "unidad": "Valor exportado / operaciones",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_COMERCIAL",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-001",
      "indicador": "Operadores habilitados vigentes",
      "unidad": "Operadores con autorización vigente",
      "frecuencia": "Mensual",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_REGULATORIA",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-002",
      "indicador": "Fiscalizaciones realizadas",
      "unidad": "Actuaciones de supervisión",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo: Inspecciones y fiscalizaciones"
    },
    {
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-003",
      "indicador": "Incumplimientos detectados",
      "unidad": "Hallazgos regulatorios",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo: Hallazgos regulatorios detectados"
    },
    {
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-004",
      "indicador": "Sanciones impuestas",
      "unidad": "Sanciones administrativas",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_REGULATORIA",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-005",
      "indicador": "Tiempo medio de habilitación",
      "unidad": "Días entre solicitud y decisión",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "reglaConsolidacion": "Reporte directo: Días trámite de habilitación"
    },
    {
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-006",
      "indicador": "Participación líder por envíos",
      "unidad": "Cuota del mayor operador",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_MERCADO",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-007",
      "indicador": "Participación líder por ingresos",
      "unidad": "Cuota del mayor operador",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_MERCADO",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-008",
      "indicador": "HHI por envíos",
      "unidad": "Índice Herfindahl-Hirschman",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_MERCADO_HHI",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-009",
      "indicador": "HHI por ingresos",
      "unidad": "Índice Herfindahl-Hirschman",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_MERCADO_HHI",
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
      "familia": "REG — Regulación y competencia",
      "codigoFamilia": "REG",
      "codigo": "OPV-REG-010",
      "indicador": "Índice de competencia postal",
      "unidad": "Índice compuesto de concentración, entradas y oferta",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-001",
      "indicador": "Consumo energético postal",
      "unidad": "Energía usada por instalaciones",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "SUMA_MACRO_PUBLICO_PRIVADO",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-002",
      "indicador": "Consumo de combustible",
      "unidad": "Combustible usado por flota",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-003",
      "indicador": "Emisiones estimadas de CO2e",
      "unidad": "Emisiones directas estimadas",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-004",
      "indicador": "Emisiones por envío",
      "unidad": "CO2e / envíos",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "reglaConsolidacion": "Emisiones CO2e / Total envíos movilizados"
    },
    {
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-005",
      "indicador": "Vehículos de bajas emisiones",
      "unidad": "Vehículos eléctricos/híbridos",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-006",
      "indicador": "Energía renovable",
      "unidad": "Participación renovable en consumo",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
      ],
      "reglaConsolidacion": "Reporte directo: Participación energía renovable"
    },
    {
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-007",
      "indicador": "Embalajes reciclables",
      "unidad": "Uso de materiales reciclables",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_COMERCIAL_OPERATIVO",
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
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-008",
      "indicador": "Residuos valorizados",
      "unidad": "Residuos reciclados/reutilizados",
      "frecuencia": "Trimestral",
      "esMultidireccion": false,
      "modoConsolidacion": "REPORTE_DIRECTO",
      "responsablePrincipal": "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES",
      "corresponsables": [],
      "direccionesReportantes": [
        "DIRECCIÓN DE INFRAESTRUCTURA Y SERVICIOS GENERALES"
      ],
      "reglaConsolidacion": "Reporte directo: Gestión y reciclaje de residuos"
    },
    {
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-009",
      "indicador": "Rutas optimizadas digitalmente",
      "unidad": "Rutas con optimización tecnológica",
      "frecuencia": "Trimestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_OPERATIVO",
      "responsablePrincipal": "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
      "corresponsables": [
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "direccionesReportantes": [
        "DIRECCIÓN DE TECNOLOGÍA DE LA INFORMACIÓN Y COMUNICACIÓN",
        "DIRECCIÓN DE GESTIÓN OPERATIVA",
        "DIRECCIÓN DEL CENTRO NACIONAL DE CONTROL"
      ],
      "reglaConsolidacion": "Rutas con optimización algorítmica/digital"
    },
    {
      "familia": "SOS — Sostenibilidad ambiental",
      "codigoFamilia": "SOS",
      "codigo": "OPV-SOS-010",
      "indicador": "Índice de sostenibilidad postal",
      "unidad": "Índice compuesto ambiental",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-001",
      "indicador": "Instalaciones críticas identificadas",
      "unidad": "Nodos clasificados críticos",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-002",
      "indicador": "Instalaciones con plan de contingencia",
      "unidad": "Nodos críticos con plan vigente",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-003",
      "indicador": "Disponibilidad de sistemas críticos",
      "unidad": "Tiempo disponible / total",
      "frecuencia": "Diario (Tiempo Real)",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_TECNICO_SEGURIDAD",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-004",
      "indicador": "Tiempo medio de recuperación",
      "unidad": "Tiempo para restaurar operación",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-005",
      "indicador": "Rutas alternativas disponibles",
      "unidad": "Rutas con alternativa viable",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-006",
      "indicador": "Redundancia de centros críticos",
      "unidad": "Centros con respaldo operacional",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-007",
      "indicador": "Cobertura de energía de respaldo",
      "unidad": "Instalaciones con UPS/generación",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_CAPACIDAD_OPERATIVIDAD",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-008",
      "indicador": "Simulacros de continuidad",
      "unidad": "Ejercicios realizados",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-009",
      "indicador": "Incidentes con afectación mayor",
      "unidad": "Eventos que superan umbral crítico",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_RESILIENCIA",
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
      "familia": "RES — Resiliencia y continuidad",
      "codigoFamilia": "RES",
      "codigo": "OPV-RES-010",
      "indicador": "Índice de resiliencia postal",
      "unidad": "Índice compuesto de continuidad y adaptación",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-001",
      "indicador": "Puntos de acceso del servicio universal",
      "unidad": "Puntos que prestan servicios mínimos definidos",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CONSOLIDACION_PUBLICO_PRIVADO",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-002",
      "indicador": "Densidad de puntos de acceso",
      "unidad": "Puntos por 100.000 habitantes",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-003",
      "indicador": "Densidad territorial de puntos",
      "unidad": "Puntos por 1.000 km²",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-004",
      "indicador": "Frecuencia de recogida",
      "unidad": "Recogidas por punto/semana",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-005",
      "indicador": "Frecuencia de entrega",
      "unidad": "Días de entrega por semana",
      "frecuencia": "Semanal",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_OPERATIVO_CONTROL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-006",
      "indicador": "Población rural con servicio universal",
      "unidad": "Población rural alcanzada",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_DEMOGRAFICO_TERRITORIAL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-007",
      "indicador": "Asequibilidad del servicio universal",
      "unidad": "Tarifa básica / ingreso de referencia",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "CRUCE_FINANCIERO_COMERCIAL",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-008",
      "indicador": "Cumplimiento de calidad del servicio universal",
      "unidad": "Metas cumplidas / metas aplicables",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "AUDITORIA_SLA_TIEMPOS",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-009",
      "indicador": "Quejas del servicio universal",
      "unidad": "Quejas / 10.000 envíos SPU",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "TASA_NORMALIZADA_VOLUMEN",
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
      "familia": "SPU — Servicio universal e inclusión",
      "codigoFamilia": "SPU",
      "codigo": "OPV-SPU-010",
      "indicador": "Índice de inclusión postal",
      "unidad": "Índice de cobertura, asequibilidad y uso",
      "frecuencia": "Semestral",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-001",
      "indicador": "IVDP nacional",
      "unidad": "Índice Venezolano de Desarrollo Postal",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-002",
      "indicador": "IVDP por estado",
      "unidad": "IVDP territorial estadal",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-003",
      "indicador": "IVDP por municipio",
      "unidad": "IVDP territorial municipal",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-004",
      "indicador": "Componente Confiabilidad",
      "unidad": "Subíndice Reliability",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-005",
      "indicador": "Componente Alcance",
      "unidad": "Subíndice Reach",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-006",
      "indicador": "Componente Relevancia",
      "unidad": "Subíndice Relevance",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-007",
      "indicador": "Componente Resiliencia",
      "unidad": "Subíndice Resilience",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-008",
      "indicador": "Índice de innovación postal",
      "unidad": "Adopción de tecnologías/nuevos servicios",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-009",
      "indicador": "Índice de preparación e-commerce",
      "unidad": "Capacidad para atender comercio electrónico",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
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
      "familia": "IVD — Desarrollo, innovación y prospectiva",
      "codigoFamilia": "IVD",
      "codigo": "OPV-IVD-010",
      "indicador": "Brecha de desarrollo postal territorial",
      "unidad": "Diferencia entre máximo y mínimo IVDP territorial",
      "frecuencia": "Anual",
      "esMultidireccion": true,
      "modoConsolidacion": "INDICE_COMPUESTO_UPU",
      "responsablePrincipal": "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
      "corresponsables": [
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
      ],
      "direccionesReportantes": [
        "DIRECCIÓN DE PLANIFICACIÓN Y PRESUPUESTO",
        "DIRECCIÓN DE GESTIÓN DEL SECTOR POSTAL"
   ],
      "reglaConsolidacion": "Brecha territorial entre máximo y mínimo IVDP"
    }
  ]
};

var CATALOGO_IPOSTEL = window.CATALOGO_IPOSTEL;

function obtenerIndicadoresMultidireccion(catalogo = CATALOGO_IPOSTEL) {
  const kpis = (catalogo.kpisPrioritarios || []).filter(i => i.esMultidireccion);
  const fam = (catalogo.catalogoPorFamilia || []).filter(i => i.esMultidireccion);
  return [...kpis, ...fam];
}

function obtenerIndicadoresPorDireccion(direccion, catalogo = CATALOGO_IPOSTEL) {
  const target = String(direccion || '').trim().toUpperCase();
  const todos = [...(catalogo.kpisPrioritarios || []), ...(catalogo.catalogoPorFamilia || [])];
  return todos.filter(i => (i.direccionesReportantes || []).some(d => String(d).toUpperCase() === target));
}

window.obtenerIndicadoresMultidireccion = obtenerIndicadoresMultidireccion;
window.obtenerIndicadoresPorDireccion = obtenerIndicadoresPorDireccion;
