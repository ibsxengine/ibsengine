export type SectorId = "taller" | "reformas" | "clinica" | "industria" | "comercial";
export type ModuleId = "ia" | "comunicacion" | "automatizacion" | "gestion";
export type DecisionKind = "client-approves" | "office-approves" | "auto" | "choice" | "review-send";

export type Sector = {
  id: SectorId;
  label: string;
  shortLabel: string;
  icon: string;
  channel: {
    kind: "whatsapp" | "call" | "email" | "voice-note";
    incoming: { from: string; text: string; attachment?: string };
    reply?: string;
    portal?: { title: string; status: string; action?: string };
  };
  ai: {
    understood: string[];
    consult: { recordId: string; note: string };
    proposal: { title: string; lines: string[] };
  };
  decision: {
    kind: DecisionKind;
    options: { id: string; label: string }[];
    defaultOptionId?: string;
  };
  automation: { trigger: string; steps: { label: string; rule: string }[] };
  management: {
    view: "vehicle-board" | "project-phases" | "day-agenda" | "order-lines" | "pipeline";
    columns?: string[];
    records: { id: string; title: string; status: string; detail: string }[];
    change: { recordId: string; from: string; to: string };
  };
  outcome: { savedTasks: [string, string, string] };
  summary: string[];
};

/** Phase durations in ms. Index 0 = prologue. */
export const PHASE_MS = [4000, 1500, 2000, 1500, 2000, 1500, 2500, 1500, 3500] as const;
export const TRANSITION_MS = 1200;
export const MODULES: { id: ModuleId; label: string }[] = [
  { id: "ia", label: "IA" },
  { id: "comunicacion", label: "Comunicación" },
  { id: "automatizacion", label: "Automatización" },
  { id: "gestion", label: "Gestión" },
];

export const SECTORS: Sector[] = [
  {
    id: "taller",
    label: "Taller y automoción",
    shortLabel: "Taller",
    icon: "⚙",
    channel: {
      kind: "whatsapp",
      incoming: { from: "Laura Méndez", text: "Hola, ¿cómo va mi Golf? Matrícula 4821 KLM" },
      reply: "Tu Golf estará listo el jueves a las 18:00",
      portal: { title: "Portal del cliente", status: "Presupuesto listo", action: "Aprobar presupuesto" },
    },
    ai: {
      understood: ["Cliente: Laura Méndez", "Vehículo: VW Golf 4821 KLM"],
      consult: { recordId: "OT-2318", note: "Presupuesto sin aprobar: pastillas y discos, 286 €" },
      proposal: {
        title: "Respuesta preparada",
        lines: ["Estado: pendiente de aprobación", "Pastillas y discos · 286 €", "Enlace al portal para aprobar"],
      },
    },
    decision: {
      kind: "client-approves",
      options: [{ id: "approve", label: "Aprobar presupuesto" }],
      defaultOptionId: "approve",
    },
    automation: {
      trigger: "Presupuesto aprobado",
      steps: [
        { label: "Pedir recambio al proveedor", rule: "Cuando presupuesto aprobado → pedir recambio" },
        { label: "Asignar a mecánico", rule: "Cuando hay piezas → asignar mecánico" },
        { label: "Avisar fecha de entrega", rule: "Cuando hay fecha → avisar al cliente" },
      ],
    },
    management: {
      view: "vehicle-board",
      columns: ["Recepción", "Diagnóstico", "Pendiente de aprobación", "En reparación", "Listo"],
      records: [
        { id: "OT-2318", title: "VW Golf 4821 KLM", status: "Pendiente de aprobación", detail: "Pastillas y discos · 286 €" },
        { id: "OT-2301", title: "Seat León 1190 BCD", status: "En reparación", detail: "Embrague" },
        { id: "OT-2294", title: "Toyota Yaris 8821 JKL", status: "Diagnóstico", detail: "Ruidos al frenar" },
      ],
      change: { recordId: "OT-2318", from: "Pendiente de aprobación", to: "En reparación" },
    },
    outcome: { savedTasks: ["Coger el teléfono", "Buscar la orden", "Llamar por el presupuesto"] },
    summary: [
      "Llega consulta por WhatsApp",
      "La IA identifica cliente y vehículo",
      "Consulta la orden OT-2318",
      "Prepara estado y presupuesto",
      "El cliente aprueba en su portal",
      "Se piden piezas y se asigna mecánico",
      "La orden pasa a reparación",
      "Se confirma la fecha de entrega",
    ],
  },
  {
    id: "reformas",
    label: "Reformas y construcción",
    shortLabel: "Reformas",
    icon: "⌂",
    channel: {
      kind: "voice-note",
      incoming: {
        from: "Encargado · obra",
        text: "La bajante del baño está rota, hay que cambiar seis metros",
        attachment: "foto-bajante.jpg",
      },
      reply: "La planificación de la obra está actualizada",
      portal: { title: "Portal del cliente", status: "Extra pendiente", action: "Aceptar extra" },
    },
    ai: {
      understood: ["Obra: baño, calle Olivo 14", "Cliente: Javier Ortega", "Incidencia: bajante"],
      consult: { recordId: "OBRA-14", note: "Tarifa fontanería · bajante PVC 110 mm" },
      proposal: {
        title: "Presupuesto de extra",
        lines: ["6 m de bajante PVC 110 mm", "Mano de obra incluida", "Total: 412 €"],
      },
    },
    decision: {
      kind: "office-approves",
      options: [
        { id: "send", label: "Enviar al cliente" },
        { id: "accept", label: "Aceptar extra" },
      ],
      defaultOptionId: "accept",
    },
    automation: {
      trigger: "Extra aceptado",
      steps: [
        { label: "Actualizar presupuesto de obra", rule: "Cuando extra aceptado → actualizar presupuesto" },
        { label: "Replanificar fases", rule: "Cuando presupuesto cambia → replanificar" },
        { label: "Pedir material", rule: "Cuando hay material nuevo → pedir" },
      ],
    },
    management: {
      view: "project-phases",
      columns: ["Demolición", "Fontanería", "Alicatado", "Pintura"],
      records: [
        { id: "OBRA-14", title: "Baño · Olivo 14", status: "Fontanería", detail: "En curso · total +412 €" },
        { id: "fase-ali", title: "Alicatado", status: "Pendiente", detail: "Desplazado +1 día" },
      ],
      change: { recordId: "OBRA-14", from: "Fontanería", to: "Fontanería" },
    },
    outcome: { savedTasks: ["Volver a la oficina", "Rehacer el presupuesto", "Perseguir la firma"] },
    summary: [
      "Llega nota de voz y foto desde la obra",
      "La IA transcribe la incidencia",
      "Consulta la obra y tarifa",
      "Prepara un presupuesto extra",
      "La oficina aprueba y el cliente acepta",
      "Actualiza planificación y pide material",
      "Alicatado se mueve un día",
      "El cliente recibe el nuevo plan",
    ],
  },
  {
    id: "clinica",
    label: "Clínicas y centros de salud",
    shortLabel: "Clínica",
    icon: "✚",
    channel: {
      kind: "call",
      incoming: { from: "Marta Gil", text: "Quería cambiar mi cita del jueves" },
      reply: "Tu cita queda el miércoles a las 17:30",
    },
    ai: {
      understood: ["Intención: cambiar cita", "Paciente identificada por su teléfono: Marta Gil"],
      consult: { recordId: "AGENDA", note: "Huecos libres: martes 10:00 · miércoles 17:30" },
      proposal: {
        title: "Opciones de cita",
        lines: ["Martes a las 10:00", "Miércoles a las 17:30"],
      },
    },
    decision: {
      kind: "auto",
      options: [
        { id: "tue", label: "Martes · 10:00" },
        { id: "wed", label: "Miércoles · 17:30" },
      ],
      defaultOptionId: "wed",
    },
    automation: {
      trigger: "Cita movida",
      steps: [
        { label: "Ofrecer hueco del jueves a lista de espera", rule: "Cuando cita liberada → ofrecer a espera" },
        { label: "Programar recordatorio 24 h antes", rule: "Cuando cita confirmada → recordatorio 24 h" },
      ],
    },
    management: {
      view: "day-agenda",
      columns: ["Jueves", "Miércoles"],
      records: [
        { id: "cita-marta", title: "Marta Gil", status: "Jueves 11:00", detail: "Cambio pendiente" },
        { id: "slot-wed", title: "Hueco 17:30", status: "Libre", detail: "Miércoles" },
        { id: "slot-thu", title: "Hueco jueves", status: "Ofrecido a lista de espera", detail: "Tras el cambio" },
      ],
      change: { recordId: "cita-marta", from: "Jueves 11:00", to: "Miércoles 17:30" },
    },
    outcome: {
      savedTasks: ["Atender el teléfono en consulta", "Buscar hueco", "Llamar a la lista de espera"],
    },
    summary: [
      "El IVR atiende la llamada",
      "Identifica petición sin datos clínicos",
      "Consulta la agenda",
      "Ofrece dos horarios",
      "La paciente elige miércoles",
      "Ofrece el hueco a lista de espera",
      "La cita cambia en la agenda",
      "Confirma por mensaje",
    ],
  },
  {
    id: "industria",
    label: "Fabricación industrial y mayoristas",
    shortLabel: "Industria",
    icon: "▤",
    channel: {
      kind: "email",
      incoming: {
        from: "Ferretería Nogal",
        text: "Pedido adjunto en PDF",
        attachment: "pedido-nogal.pdf",
      },
      reply: "Pedido confirmado · entrega programada",
      portal: { title: "Portal del cliente", status: "En preparación", action: undefined },
    },
    ai: {
      understood: [
        "4 líneas de pedido extraídas",
        "Referencias, descripciones y cantidades",
      ],
      consult: { recordId: "PED-0412", note: "Bisagra BX-40: sin stock" },
      proposal: {
        title: "Opciones de suministro",
        lines: ["Sustituir por BX-42, equivalente", "Entrega parcial y el resto en 5 días"],
      },
    },
    decision: {
      kind: "choice",
      options: [
        { id: "bx42", label: "Sustituir por BX-42" },
        { id: "partial", label: "Entrega parcial" },
      ],
      defaultOptionId: "bx42",
    },
    automation: {
      trigger: "Pedido confirmado",
      steps: [
        { label: "Orden de preparación al almacén", rule: "Cuando confirmado → preparar" },
        { label: "Albarán", rule: "Cuando preparado → albarán" },
        { label: "Fecha de entrega", rule: "Cuando albarán → fecha" },
        { label: "Aviso al cliente", rule: "Cuando hay fecha → avisar" },
      ],
    },
    management: {
      view: "order-lines",
      columns: ["Recibido", "En preparación"],
      records: [
        { id: "PED-0412", title: "Pedido Ferretería Nogal", status: "Recibido", detail: "4 líneas" },
        { id: "BX-40", title: "Bisagra BX-40", status: "Sin stock", detail: "Ámbar" },
        { id: "BX-42", title: "Bisagra BX-42", status: "Disponible", detail: "Equivalente" },
      ],
      change: { recordId: "PED-0412", from: "Recibido", to: "En preparación" },
    },
    outcome: { savedTasks: ["Teclear el pedido", "Preguntar al almacén", "Contestar el correo"] },
    summary: [
      "Entra pedido por correo con PDF",
      "Extrae cuatro líneas",
      "Comprueba unidades disponibles",
      "Prepara alternativas de entrega",
      "Se elige producto equivalente",
      "Lanza preparación y albarán",
      "Actualiza estado del pedido",
      "El portal refleja la entrega",
    ],
  },
  {
    id: "comercial",
    label: "Comerciales y servicios profesionales",
    shortLabel: "Comercial",
    icon: "◇",
    channel: {
      kind: "voice-note",
      incoming: {
        from: "Comercial",
        text: "Quieren el plan anual con mantenimiento, propuesta antes del viernes",
      },
      reply: "Propuesta enviada · seguimiento programado",
      portal: { title: "Portal del cliente", status: "Pendiente de firma", action: "Firmar" },
    },
    ai: {
      understood: ["Enviar propuesta antes del viernes", "Incluir mantenimiento"],
      consult: { recordId: "CLI-882", note: "Ficha e historial del cliente" },
      proposal: {
        title: "Propuesta lista",
        lines: ["PDF del plan anual con mantenimiento", "2 tareas de seguimiento creadas"],
      },
    },
    decision: {
      kind: "review-send",
      options: [{ id: "send", label: "Enviar" }],
      defaultOptionId: "send",
    },
    automation: {
      trigger: "Propuesta enviada",
      steps: [
        { label: "Si no se abre en 3 días, recordatorio", rule: "Cuando no abierta en 3 días → recordar" },
        { label: "Abierta y aceptada → alta de expediente", rule: "Cuando aceptada → alta" },
        { label: "Solicitud de documentación", rule: "Cuando alta → pedir documentación" },
      ],
    },
    management: {
      view: "pipeline",
      columns: ["Contacto", "Propuesta", "Negociación", "Ganada"],
      records: [
        { id: "OPP-19", title: "Plan anual · mantenimiento", status: "Contacto", detail: "Propuesta antes del viernes" },
      ],
      change: { recordId: "OPP-19", from: "Contacto", to: "Propuesta" },
    },
    outcome: {
      savedTasks: ["Redactar el acta", "Preparar la propuesta", "Acordarse del seguimiento"],
    },
    summary: [
      "El comercial graba una nota de voz",
      "La IA resume y extrae compromisos",
      "Consulta ficha e historial",
      "Prepara la propuesta y tareas",
      "El comercial revisa y envía",
      "Programa el seguimiento",
      "La oportunidad avanza en el pipeline",
      "El cliente firma en el portal",
    ],
  },
];

export function getSector(id: SectorId) {
  return SECTORS.find((s) => s.id === id) ?? SECTORS[0];
}

export function activeModuleForPhase(phase: number): ModuleId {
  if (phase <= 0) return "ia";
  if (phase === 1 || phase === 8) return "comunicacion";
  if (phase === 6) return "automatizacion";
  if (phase === 7) return "gestion";
  return "ia";
}
