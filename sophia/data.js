// Datos mock para Sophia — Percent Servicios Inmobiliarios
window.SophiaData = {
  currentUser: { name: "Joaquín Pérez", role: "Director General", initials: "JP" },
  offices: ["Todas las oficinas", "Altea", "Calpe", "Benidorm"],

  // Frase del día
  pulse: {
    dead: 128,
    activeOffers: 14,
    revenue: 187420,
    revenueDelta: 12.4,
  },

  // Acciones del día
  actions: [
    {
      id: "ALT-0667",
      kind: "Inmueble",
      type: "Villa · Altea",
      headline: "Villa ALT-0667 · 485.000 €",
      problem: "83 días en cartera · 0 visitas · desviación 28% vs valoración MDI · exclusiva vence en 9 días",
      cta: "BAJAR PRECIO",
      severity: "red",
    },
    {
      id: "LEAD-2481",
      kind: "Oportunidad",
      type: "Oferta pendiente · Calpe",
      headline: "CAL-0088 · oferta 312.000 € (propietario pide 325.000 €)",
      problem: "48h para responder · probabilidad 87% · comisión estimada 9.360 €",
      cta: "PRIORIZAR CIERRE",
      severity: "amber",
    },
    {
      id: "AG-ANDREA",
      kind: "Agente",
      type: "Rendimiento · Altea",
      headline: "Andrea V. · 53% de su cartera en stock muerto",
      problem: "ROI 0.8x · 14 inmuebles sin visita en 60d · 2º mes consecutivo por debajo",
      cta: "CORREGIR AGENTE",
      severity: "red",
    },
    {
      id: "LEAD-3104",
      kind: "Lead",
      type: "Hipoteca · Benidorm",
      headline: "Familia Ortega · compra 290.000 € · sin financiación asignada",
      problem: "Lead de Carmen sin derivar · oportunidad hipoteca ~2.100 €",
      cta: "DERIVAR A HIPOTECAS",
      severity: "amber",
    },
    {
      id: "BEN-0045",
      kind: "Inmueble",
      type: "Apartamento · Benidorm",
      headline: "BEN-0045 · 178.000 € · exclusiva vence hoy",
      problem: "0 ofertas en 120d · 4 visitas · desviación 6% vs mercado",
      cta: "NO RENOVAR EXCLUSIVA",
      severity: "amber",
    },
    {
      id: "LEAD-2199",
      kind: "Lead",
      type: "Reasignación · Calpe",
      headline: "Lead premium (>450k) asignado a agente junior",
      problem: "7 días sin contacto · perfil requiere agente senior",
      cta: "REASIGNAR LEAD",
      severity: "amber",
    },
    {
      id: "LEAD-1788",
      kind: "Lead",
      type: "Dormido · Altea",
      headline: "Marcus Weber · interesado en chalet 400k-500k",
      problem: "Silencio 41 días · nuevo stock encaja con su búsqueda",
      cta: "REACTIVAR LEAD",
      severity: "neutral",
    },
  ],

  // Mini KPIs pestaña Hoy
  miniKpis: [
    { label: "Leads Carmen hoy", value: "23", delta: "+4", trend: "up" },
    { label: "Hipotecas en curso", value: "18", delta: "+2", trend: "up" },
    { label: "Pipeline 30d", value: "1.24M €", delta: "+8.1%", trend: "up" },
    { label: "Stock muerto", value: "128", delta: "-6", trend: "down-good" },
  ],

  // Cierres inminentes
  imminentClosings: [
    { ref: "CAL-0088", type: "Apartamento · Calpe", price: 312000, prob: 87, commission: 9360, agent: "Víctor M.", eta: "48h" },
    { ref: "ALT-0412", type: "Chalet · Altea", price: 548000, prob: 82, commission: 16440, agent: "Carlos S.", eta: "5 días" },
    { ref: "BEN-0203", type: "Ático · Benidorm", price: 265000, prob: 91, commission: 7950, agent: "María J.", eta: "72h" },
  ],

  // Pestaña Negocio
  businessKpis: [
    { label: "Facturación mes", value: "187k €", delta: "+12.4%", trend: "up" },
    { label: "Comisiones totales", value: "94k €", delta: "+9.8%", trend: "up" },
    { label: "Ingresos hipotecas", value: "29k €", delta: "+21.3%", trend: "up", accent: true },
    { label: "Pipeline 30d", value: "1.24M €", delta: "+8.1%", trend: "up" },
    { label: "Com. ponderada", value: "313k €", delta: "+4.2%", trend: "up" },
  ],

  // Serie 7 meses — facturación vs hipotecas
  revenueSeries: {
    months: ["Oct", "Nov", "Dic", "Ene", "Feb", "Mar", "Abr"],
    facturacion: [132, 118, 148, 162, 171, 168, 187],
    hipotecas: [18, 14, 22, 19, 24, 22, 29],
  },

  // Cierres previstos — pestaña Negocio
  forecastClosings: [
    { ref: "CAL-0088", type: "Apartamento · Calpe", price: 312000, prob: 87, commission: 9360, eta: "48h" },
    { ref: "BEN-0203", type: "Ático · Benidorm", price: 265000, prob: 91, commission: 7950, eta: "72h" },
    { ref: "ALT-0412", type: "Chalet · Altea", price: 548000, prob: 82, commission: 16440, eta: "5 días" },
    { ref: "ALT-0501", type: "Villa · Altea", price: 620000, prob: 74, commission: 18600, eta: "12 días" },
    { ref: "CAL-0311", type: "Adosado · Calpe", price: 234000, prob: 68, commission: 7020, eta: "18 días" },
    { ref: "BEN-0167", type: "Apartamento · Benidorm", price: 189000, prob: 61, commission: 5670, eta: "22 días" },
  ],

  // ROI por agente
  agentROI: [
    { name: "Víctor M.", office: "Calpe", commissions: 28400, cost: 3800, roi: 7.5, dead: 8, level: "alto" },
    { name: "Carlos S.", office: "Altea", commissions: 22100, cost: 4200, roi: 5.3, dead: 14, level: "alto" },
    { name: "María J.", office: "Benidorm", commissions: 18900, cost: 3600, roi: 5.2, dead: 19, level: "medio" },
    { name: "Andrea V.", office: "Altea", commissions: 3040, cost: 3800, roi: 0.8, dead: 53, level: "bajo" },
  ],

  // Cartera — 3 clases
  portfolioBuckets: {
    red: { count: 142, label: "Muerto", pct: 68, desc: "Sin visitas o con desviación >20%" },
    amber: { count: 41, label: "Riesgo", pct: 20, desc: "Visitas escasas o exclusiva al vencer" },
    green: { count: 24, label: "Vendible", pct: 12, desc: "Activos saludables con tracción" },
  },

  // Inventario completo (muestra ~24 filas representativas)
  portfolio: [
    { ref: "ALT-0667", class: "red", type: "Villa", office: "Altea", agent: "Andrea V.", price: 485000, deviation: 28, visits: 0, days: 83, exclusive: "9d", decision: "BAJAR PRECIO" },
    { ref: "ALT-0412", class: "green", type: "Chalet", office: "Altea", agent: "Carlos S.", price: 548000, deviation: 2, visits: 11, days: 22, exclusive: "Activa", decision: "PRIORIZAR CIERRE" },
    { ref: "CAL-0088", class: "green", type: "Apartamento", office: "Calpe", agent: "Víctor M.", price: 325000, deviation: -3, visits: 9, days: 14, exclusive: "Activa", decision: "PRIORIZAR CIERRE" },
    { ref: "BEN-0045", class: "amber", type: "Apartamento", office: "Benidorm", agent: "María J.", price: 178000, deviation: 6, visits: 4, days: 120, exclusive: "Hoy", decision: "NO RENOVAR EXCLUSIVA" },
    { ref: "ALT-0501", class: "amber", type: "Villa", office: "Altea", agent: "Carlos S.", price: 620000, deviation: 12, visits: 3, days: 58, exclusive: "22d", decision: "BAJAR PRECIO" },
    { ref: "BEN-0203", class: "green", type: "Ático", office: "Benidorm", agent: "María J.", price: 265000, deviation: 1, visits: 7, days: 19, exclusive: "Activa", decision: "PRIORIZAR CIERRE" },
    { ref: "ALT-0334", class: "red", type: "Casa", office: "Altea", agent: "Andrea V.", price: 398000, deviation: 22, visits: 1, days: 94, exclusive: "14d", decision: "BAJAR PRECIO" },
    { ref: "CAL-0311", class: "amber", type: "Adosado", office: "Calpe", agent: "Víctor M.", price: 234000, deviation: 8, visits: 5, days: 46, exclusive: "31d", decision: "AUDITAR CARTERA" },
    { ref: "ALT-0189", class: "red", type: "Apartamento", office: "Altea", agent: "Andrea V.", price: 156000, deviation: 18, visits: 0, days: 112, exclusive: "Vencida", decision: "NO RENOVAR EXCLUSIVA" },
    { ref: "BEN-0167", class: "amber", type: "Apartamento", office: "Benidorm", agent: "María J.", price: 189000, deviation: 5, visits: 6, days: 38, exclusive: "40d", decision: "AUDITAR CARTERA" },
    { ref: "CAL-0402", class: "red", type: "Chalet", office: "Calpe", agent: "Víctor M.", price: 445000, deviation: 19, visits: 2, days: 76, exclusive: "17d", decision: "BAJAR PRECIO" },
    { ref: "ALT-0255", class: "red", type: "Villa", office: "Altea", agent: "Andrea V.", price: 529000, deviation: 31, visits: 0, days: 134, exclusive: "Vencida", decision: "BAJAR PRECIO" },
    { ref: "BEN-0088", class: "red", type: "Adosado", office: "Benidorm", agent: "María J.", price: 212000, deviation: 14, visits: 1, days: 89, exclusive: "6d", decision: "NO RENOVAR EXCLUSIVA" },
    { ref: "ALT-0701", class: "green", type: "Casa", office: "Altea", agent: "Carlos S.", price: 410000, deviation: -1, visits: 8, days: 11, exclusive: "Activa", decision: "—" },
    { ref: "CAL-0157", class: "red", type: "Apartamento", office: "Calpe", agent: "Víctor M.", price: 198000, deviation: 16, visits: 0, days: 71, exclusive: "11d", decision: "BAJAR PRECIO" },
    { ref: "BEN-0411", class: "amber", type: "Ático", office: "Benidorm", agent: "María J.", price: 298000, deviation: 9, visits: 4, days: 52, exclusive: "28d", decision: "AUDITAR CARTERA" },
    { ref: "ALT-0599", class: "red", type: "Villa", office: "Altea", agent: "Andrea V.", price: 575000, deviation: 24, visits: 0, days: 101, exclusive: "4d", decision: "BAJAR PRECIO" },
    { ref: "CAL-0223", class: "red", type: "Casa", office: "Calpe", agent: "Víctor M.", price: 289000, deviation: 11, visits: 2, days: 67, exclusive: "19d", decision: "BAJAR PRECIO" },
    { ref: "BEN-0302", class: "red", type: "Apartamento", office: "Benidorm", agent: "María J.", price: 165000, deviation: 13, visits: 1, days: 82, exclusive: "8d", decision: "BAJAR PRECIO" },
    { ref: "ALT-0144", class: "amber", type: "Casa", office: "Altea", agent: "Carlos S.", price: 362000, deviation: 7, visits: 3, days: 44, exclusive: "35d", decision: "AUDITAR CARTERA" },
  ],

  // Agentes (pestaña Equipo)
  agents: [
    {
      name: "Víctor M.", office: "Calpe", initials: "VM", roi: 7.5, dead: 11,
      daysToVisit: 2.8, captureToSale: 0.34, level: "alto",
      avatar: "#c8a96e",
    },
    {
      name: "Carlos S.", office: "Altea", initials: "CS", roi: 5.3, dead: 18,
      daysToVisit: 3.4, captureToSale: 0.27, level: "alto",
      avatar: "#4a9eff",
    },
    {
      name: "María J.", office: "Benidorm", initials: "MJ", roi: 5.2, dead: 23,
      daysToVisit: 3.9, captureToSale: 0.24, level: "medio",
      avatar: "#2ecc71",
    },
    {
      name: "Andrea V.", office: "Altea", initials: "AV", roi: 0.8, dead: 53,
      daysToVisit: 7.2, captureToSale: 0.08, level: "bajo",
      avatar: "#e74c3c",
    },
  ],

  // Origen de leads (donut) — pestaña Negocio
  leadSources: [
    { label: "Idealista", pct: 38, color: "#0071CE" },
    { label: "Fotocasa",  pct: 24, color: "#EF4444" },
    { label: "Referidos", pct: 18, color: "#10B981" },
    { label: "Web",       pct: 12, color: "#C8A96E" },
    { label: "Carmen",    pct:  8, color: "#A855F7" },
  ],

  // Cierres mensuales últimos 7 meses
  monthlyClosings: {
    months: ["Oct", "Nov", "Dic", "Ene", "Feb", "Mar", "Abr"],
    values: [3, 4, 5, 8, 7, 6, 6],
  },

  // Pipeline activo — oportunidades con % progreso
  activePipeline: [
    { ref: "OP-006", inmueble: "ALT-0667", value: 26981, pct: 45, color: "#C8A96E" },
    { ref: "OP-007", inmueble: "CAL-0012", value: 27459, pct: 86, color: "#10B981" },
    { ref: "OP-008", inmueble: "BEN-0034", value: 15256, pct: 70, color: "#C8A96E" },
    { ref: "OP-009", inmueble: "ALT-0023", value: 18638, pct: 48, color: "#C8A96E" },
    { ref: "OP-010", inmueble: "CAL-0045", value: 44796, pct: 81, color: "#10B981" },
  ],

  // Ranking agentes — comisiones mes
  agentRanking: [
    { name: "Andrea V.", comm: 259889, ops: 17, initials: "AV", color: "#C8A96E" },
    { name: "María J.",  comm: 240480, ops: 15, initials: "MJ", color: "#0071CE" },
    { name: "Víctor M.", comm: 220753, ops: 13, initials: "VM", color: "#00B8D4" },
    { name: "Carlos S.", comm: 172373, ops: 11, initials: "CS", color: "#10B981" },
  ],

  // Prompts pestaña Asistente IA
  suggestedPrompts: [
    "¿Qué tengo que hacer hoy?",
    "¿Dónde estoy perdiendo ventas?",
    "¿Qué agentes tengo que corregir?",
    "¿Qué inmuebles debo bajar de precio?",
    "Prepárame informe Q1 por comerciales",
    "¿Qué exclusivas vencen esta semana?",
    "Dame el ranking de ROI del mes",
    "¿Cuánto pipeline tengo a 30 días?",
  ],

  // Guiones pre-cargados del chatbot por CTA
  sophiaScripts: {
    "BAJAR PRECIO": {
      context: "ALT-0667",
      message: "Tienes la villa ALT-0667 a 485.000 €. Valoración MDI 378.000 €, desviación 28%. 83 días en cartera, 0 visitas, exclusiva vence en 9 días. Recomiendo bajada a 405.000–420.000 €. ¿Preparo borrador del mensaje para el propietario?",
      quick: ["Sí, prepáralo", "Resúmeme los argumentos"],
    },
    "PRIORIZAR CIERRE": {
      context: "CAL-0088",
      message: "Oferta viva en CAL-0088: 312.000 € con el propietario pidiendo 325.000 €. Probabilidad de cierre 87%, comisión estimada 9.360 €. Ventana de 48h. Recomiendo llamada directa al propietario con argumentario de mercado. ¿Preparo el guión?",
      quick: ["Sí, preparar guión", "Ver comparables"],
    },
    "CORREGIR AGENTE": {
      context: "Andrea V.",
      message: "Andrea V. lleva 2 meses bajo objetivo. 53% de su cartera es stock muerto, ROI 0.8x, 14 inmuebles sin visita en 60 días. Tres opciones: plan de mejora 30d, redistribuir cartera, o conversación de salida. ¿Qué camino exploramos?",
      quick: ["Plan de mejora 30d", "Redistribuir cartera"],
    },
    "DERIVAR A HIPOTECAS": {
      context: "LEAD-3104",
      message: "Familia Ortega — compra 290.000 € en Benidorm, todavía sin financiación asignada. Lead originado por Carmen el 14/04. Oportunidad hipoteca estimada 2.100 €. ¿Derivo a equipo hipotecas con nota de urgencia?",
      quick: ["Sí, derivar", "Ver histórico Carmen"],
    },
    "NO RENOVAR EXCLUSIVA": {
      context: "BEN-0045",
      message: "BEN-0045: exclusiva vence hoy. 120 días en cartera, 4 visitas, 0 ofertas. Desviación 6% (dentro de rango). Recomiendo no renovar y devolver al propietario con informe de causas. ¿Genero el informe?",
      quick: ["Sí, generar informe", "Renovar 30d más"],
    },
    "REASIGNAR LEAD": {
      context: "LEAD-2199",
      message: "Lead premium >450k asignado a agente junior sin respuesta en 7 días. Candidatos senior disponibles: Víctor M. (ROI 7.5x) y Carlos S. (ROI 5.3x). ¿A cuál reasigno?",
      quick: ["Asignar a Víctor M.", "Asignar a Carlos S."],
    },
    "REACTIVAR LEAD": {
      context: "LEAD-1788",
      message: "Marcus Weber — silencio 41 días, buscaba chalet 400k-500k. Tenemos 3 altas nuevas que encajan (ALT-0701, ALT-0412, ALT-0501). ¿Preparo email con la selección?",
      quick: ["Sí, preparar email", "Llamada en vez de email"],
    },
    "AUDITAR CARTERA": {
      context: "Altea",
      message: "Auditoría rápida cartera Altea: 72 inmuebles, 48 en clase C, desviación media 14%. Principal causa: sobrevaloración en captación. ¿Preparo informe con top 10 a corregir?",
      quick: ["Sí, preparar informe", "Filtrar solo >400k"],
    },
  },
};
