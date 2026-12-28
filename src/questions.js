const verdaderoFalso = ['Verdadero', 'Falso'];

export const checks = {
  cuidado: [
    {
      prompt: 'El cuidado interrumpe momentáneamente el trabajo pedagógico para atender las necesidades físicas.',
      options: verdaderoFalso,
      correct: 1,
      feedback: 'Alimentar, asear y consolar son oportunidades de aprendizaje y vínculo. Pensar que interrumpen la educación reproduce la división entre asistencia y pedagogía.',
      retry: 'Piensa en lo que aprende el niño cuando el adulto explica un gesto de cuidado y le permite participar. ¿Esa interacción forma parte del trabajo pedagógico?',
    },
    {
      prompt: 'El docente debe delegar por completo el cambio de ropa para dedicarse exclusivamente a actividades grupales.',
      options: verdaderoFalso,
      correct: 1,
      feedback: 'El cambio de ropa ofrece atención individual: explicar el gesto, escuchar y permitir que el niño colabore contribuye a construir confianza.',
      retry: 'Distingue el trabajo en equipo de separar por completo la asistencia y la enseñanza. ¿Qué oportunidad de aprendizaje se pierde si solo se consideran educativas las actividades grupales?',
    },
    {
      prompt: 'La ética del cuidado implica reconocer a la familia como primer entorno protector y dialogar desde la corresponsabilidad.',
      options: verdaderoFalso,
      correct: 0,
      feedback: 'El docente garantiza derechos en el entorno educativo y articula esfuerzos con las familias. Esa colaboración respeta su papel protector.',
      retry: 'Revisa qué significa corresponsabilidad: cuando la familia y la institución acuerdan una forma de cuidar, cada una conserva responsabilidades propias.',
    },
    {
      prompt: 'El modelo tutelar reconocía a niñas y niños como titulares plenos de derechos desde el nacimiento.',
      options: verdaderoFalso,
      correct: 1,
      feedback: 'El modelo tutelar veía a la niñez como receptora de asistencia. El reconocimiento de la titularidad de derechos corresponde al enfoque contemporáneo.',
      retry: 'Compara el lugar que cada enfoque concede a la niñez: recibir asistencia no equivale a participar como sujeto de derechos.',
    },
    {
      label: 'Decisión de aula',
      prompt: 'Un niño de tres años derrama pintura sobre su ropa y llora. ¿Cómo acompañarías el cambio de prendas?',
      options: [
        'Cambiarle la ropa con rapidez y en silencio para recuperar el ritmo de trabajo del grupo.',
        'Reconocer su angustia, anticipar el cambio e invitarlo a intentar quitarse la camiseta con tu apoyo.',
        'Explicarle que la pintura se lava con facilidad y retirarle la ropa para que deje de llorar.',
        'Pedirle que espere con la ropa manchada hasta que su familia pueda cambiarlo al final de la jornada.',
      ],
      correct: 1,
      feedback: 'Nombrar la emoción, anticipar la acción e invitar al niño a colaborar convierte el incidente en una oportunidad de contención y participación.',
      retry: 'Vuelve a mirar las alternativas: ¿cuál atiende la angustia en ese momento y conserva una parte del cambio de ropa que el niño puede hacer?',
    },
  ],
  vinculos: [
    {
      prompt: 'La pedagogía lenta propone respetar los ritmos de aprendizaje y las necesidades corporales durante la jornada.',
      options: verdaderoFalso,
      correct: 0,
      feedback: 'Respetar estos ritmos permite que las transiciones, la alimentación y el descanso tengan el tiempo que necesitan, aun cuando la agenda institucional presiona.',
      retry: 'Piensa qué ajustaría una docente si el grupo necesita más tiempo para descansar antes de pasar a otra actividad: el ritmo infantil o la transición programada.',
    },
    {
      prompt: 'Si un niño cierra la boca en señal de saciedad, conviene distraerlo con un teléfono para que termine la comida.',
      options: verdaderoFalso,
      correct: 1,
      feedback: 'Una pantalla desplaza la atención de las señales de saciedad. Una respuesta sensible las reconoce y mantiene el intercambio sin presión.',
      retry: 'El niño ya está comunicando algo con su cuerpo. Pregúntate qué sucede con esa señal si la atención pasa de la comida a una pantalla.',
    },
  ],
  autonomia: [
    {
      label: 'Decisión de aula',
      prompt: 'Una niña de dos años y medio duda al servirse agua y te mira. La jarra pesa poco y está a temperatura ambiente. ¿Cómo intervienes?',
      options: [
        'Retirar la jarra con cuidado y servirle el agua para evitar un derrame y agilizar la limpieza.',
        'Cubrir sus manos y sostener todo el peso de la jarra para controlar el ángulo de inclinación.',
        'Alejarte de la mesa y dejar que pruebe por su cuenta para que encuentre el movimiento adecuado.',
        'Animarla con palabras, quedarte cerca por si resbala la jarra y dejar que ella la incline.',
      ],
      correct: 3,
      feedback: 'La guía verbal y la cercanía permiten responder si aparece un peligro y, al mismo tiempo, conservan la iniciativa motriz de la niña.',
      retry: 'El peso de la jarra y la temperatura del agua no indican un peligro inmediato. Busca una opción que deje la acción en manos de la niña y permita al adulto responder si hace falta.',
    },
  ],
};

export const associations = [
  { id: 'bienestar', term: 'Bienestar cotidiano', meaning: 'Equilibrio que surge al atender oportunamente las necesidades físicas, afectivas y de protección.' },
  { id: 'vinculos', term: 'Vínculos sensibles', meaning: 'Interacción que responde con empatía, contacto visual y atención a las señales infantiles.' },
  { id: 'horario', term: 'Horario estandarizado', meaning: 'Organización que impone un ritmo común sin distinguir las necesidades biológicas individuales.' },
  { id: 'mediacion', term: 'Mediación semántica', meaning: 'Conversación que amplía el vocabulario al describir sensaciones y atributos durante la comida.' },
];

export const brushingSteps = [
  'Revisar el entorno y corregir peligros, como charcos o escalones inestables.',
  'Disponer el vaso, el cepillo y una dosis segura de crema al alcance.',
  'Dar una consigna descriptiva y situarse cerca para mantener la supervisión.',
  'Observar la técnica y ajustar la ayuda si surge una dificultad grave o un riesgo.',
  'Cerrar la rutina con un diálogo que reconozca el esfuerzo y la independencia.',
];
