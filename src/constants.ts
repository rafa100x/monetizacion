export interface Question {
  id: number;
  text: string;
  type: 'choice' | 'input' | 'calculator';
  options?: string[];
  placeholder?: string;
  warningOn?: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Cómo recibes actualmente la mayoría de tus consultas fuera de hora?",
    type: 'choice',
    options: ["WhatsApp", "Llamadas telefónicas", "Correo electrónico", "Secretaria / Consultorio"],
    warningOn: "WhatsApp"
  },
  {
    id: 2,
    text: "¿Cuántas consultas administrativas (recetas, turnos, dudas) recibes por WhatsApp al día?",
    type: 'choice',
    options: ["Menos de 5", "Entre 5 y 15", "Más de 15", "Es incalculable"]
  },
  {
    id: 3,
    text: "¿Sientes que tu vida personal se ve interrumpida por mensajes de pacientes en horarios de descanso?",
    type: 'choice',
    options: ["Nunca", "A veces", "Frecuentemente", "Todo el tiempo"]
  },
  {
    id: 4,
    text: "¿Cobras por estas consultas digitales o gestiones administrativas realizadas por chat?",
    type: 'choice',
    options: ["Sí, siempre", "Solo en algunos casos", "Casi nunca", "No, me da vergüenza cobrar por chat"]
  },
  {
    id: 5,
    text: "Calculadora de Fuga de Ingresos",
    type: 'calculator',
    placeholder: "Ej: 20"
  },
  {
    id: 6,
    text: "¿Cuánto tiempo dedicas al día a responder mensajes de pacientes fuera de consulta?",
    type: 'choice',
    options: ["Menos de 30 min", "30 a 60 min", "1 a 2 horas", "Más de 2 horas"]
  },
  {
    id: 7,
    text: "¿Te preocupa la seguridad de los datos sensibles compartidos por WhatsApp (Ley de Protección de Datos)?",
    type: 'choice',
    options: ["No me preocupa", "Un poco", "Bastante", "Es mi mayor preocupación"]
  },
  {
    id: 8,
    text: "¿Has tenido problemas o reclamos por consejos médicos dados informalmente por chat?",
    type: 'choice',
    options: ["Nunca", "Una vez", "Varias veces", "Prefiero no responder"]
  },
  {
    id: 9,
    text: "¿Qué porcentaje de tus pacientes te contacta directamente a tu número personal?",
    type: 'choice',
    options: ["Menos del 10%", "Entre 10% y 50%", "Más del 50%", "Casi el 100%"]
  },
  {
    id: 10,
    text: "¿Tienes un sistema de triaje para priorizar urgencias sobre consultas administrativas?",
    type: 'choice',
    options: ["Sí, automatizado", "Sí, lo hace mi secretaria", "No, respondo según llegan", "No, es un caos"]
  },
  {
    id: 11,
    text: "¿Cuánto tiempo tardas en promedio en encontrar la historia clínica de un paciente que te escribe por chat?",
    type: 'choice',
    options: ["Segundos (está integrado)", "1 a 3 minutos", "Más de 5 minutos", "No la busco, respondo de memoria"]
  },
  {
    id: 12,
    text: "¿Te gustaría automatizar el cobro de consultas digitales de forma segura y profesional?",
    type: 'choice',
    options: ["Sí, me urge", "Me interesa", "Tal vez", "No por ahora"]
  },
  {
    id: 13,
    text: "¿Estarías dispuesto a migrar a tus pacientes a una plataforma profesional si eso garantiza tu privacidad?",
    type: 'choice',
    options: ["Totalmente", "Si es fácil de usar", "Si mis pacientes aceptan", "No lo creo"]
  },
  {
    id: 14,
    text: "¿Cuánto valoras recuperar 2 horas diarias de tiempo administrativo para tu vida personal?",
    type: 'choice',
    options: ["No tiene precio", "Mucho", "Algo", "Poco"]
  },
  {
    id: 15,
    text: "Para finalizar, ingresa tu Matrícula Profesional para validar tu perfil.",
    type: 'input',
    placeholder: "Ej: MN 123456"
  }
];
