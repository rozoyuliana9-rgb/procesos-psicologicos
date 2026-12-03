/**
 * js/data.js
 * Datos académicos estructurados para el recurso digital educativo de la UNAD.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.data = {
  processes: {
    memoria: {
      title: 'Memoria',
      category: 'Proceso psicológico básico',
      badgeClass: 'badge-blue',
      sections: [
        {
          heading: 'Definición',
          body: 'La memoria es el proceso psicológico básico que permite registrar, conservar y evocar información, conocimientos y experiencias vividas. Gracias a ella, el ser humano mantiene continuidad en su identidad y aprende de sus interacciones con el entorno.'
        },
        {
          heading: 'Codificación',
          body: 'Es la fase inicial en la que la información recibida por los sentidos se transforma en representaciones mentales manejables. Una codificación profunda —relacionando nuevos datos con conocimientos previos— favorece un recuerdo más duradero.'
        },
        {
          heading: 'Almacenamiento',
          body: 'Consiste en retener y organizar la información codificada a lo largo del tiempo, pasando por sistemas como la memoria sensorial, la memoria a corto plazo o de trabajo y la memoria a largo plazo.'
        },
        {
          heading: 'Recuperación',
          body: 'Es el proceso mediante el cual se accede a la información almacenada cuando se necesita para responder una pregunta, ejecutar una tarea o tomar una decisión en el presente.'
        },
        {
          heading: 'Importancia en el aprendizaje y la vida cotidiana',
          body: 'Sin la memoria no sería posible consolidar hábitos, comprender lecturas, recordar compromisos ni aplicar aprendizajes previos a situaciones nuevas en la universidad, el trabajo o el hogar.'
        }
      ]
    },
    motivacion: {
      title: 'Motivación',
      category: 'Proceso psicológico activador',
      badgeClass: 'badge-purple',
      sections: [
        {
          heading: 'Definición',
          body: 'La motivación es el proceso psicológico activador que impulsa, orienta y mantiene la conducta de una persona hacia el cumplimiento de metas o la satisfacción de necesidades.'
        },
        {
          heading: 'Dirección de la conducta',
          body: 'Determina hacia qué objetivo concreto se canalizan las acciones del individuo; por ejemplo, elegir dedicar la tarde a repasar un curso universitario en lugar de postergar el estudio.'
        },
        {
          heading: 'Intensidad del esfuerzo',
          body: 'Se refiere al nivel de energía, atención y compromiso que la persona invierte en una actividad. Una motivación clara suele traducirse en mayor concentración y calidad en el desempeño.'
        },
        {
          heading: 'Persistencia',
          body: 'Es la capacidad de sostener el esfuerzo a lo largo del tiempo, incluso frente a dificultades, distracciones o resultados iniciales adversos, hasta alcanzar la meta propuesta.'
        },
        {
          heading: 'Motivación intrínseca y extrínseca',
          body: 'La motivación intrínseca nace del interés genuino, la curiosidad y la satisfacción personal por aprender; la motivación extrínseca responde a incentivos externos como calificaciones, reconocimientos o metas laborales. Ambas pueden complementarse en la formación profesional.'
        }
      ]
    },
    pensamiento: {
      title: 'Pensamiento',
      category: 'Proceso psicológico superior',
      badgeClass: 'badge-cyan',
      sections: [
        {
          heading: 'Definición',
          body: 'El pensamiento es un proceso psicológico superior que permite manipular representaciones mentales, conceptos, imágenes y símbolos para comprender la realidad y generar nuevas ideas.'
        },
        {
          heading: 'Razonamiento',
          body: 'Implica establecer relaciones lógicas entre premisas, evidencias y conclusiones, evaluando argumentos de forma inductiva, deductiva o crítica.'
        },
        {
          heading: 'Resolución de problemas',
          body: 'Consiste en identificar un obstáculo o reto, explorar estrategias posibles, evaluar alternativas y aplicar una solución eficaz cuando no existe una respuesta automática.'
        },
        {
          heading: 'Análisis de información',
          body: 'Permite descomponer situaciones o textos complejos en sus elementos esenciales, distinguir ideas principales de secundarias y detectar contradicciones o patrones.'
        },
        {
          heading: 'Toma de decisiones',
          body: 'Integra el análisis de opciones, consecuencias y criterios personales o éticos para elegir el curso de acción más adecuado en la vida académica, profesional y cotidiana.'
        }
      ]
    }
  },

  integrationNodes: {
    interdependencia: {
      badge: 'Sistema interdependiente',
      title: 'Interacción dinámica y recíproca',
      text: 'Los procesos psicológicos no siguen un orden rígido ni aislado. En cualquier situación cotidiana, la memoria, la motivación y el pensamiento se activan en paralelo y se retroalimentan constantemente.',
      edges: ['edge-memoria-motivacion', 'edge-memoria-pensamiento', 'edge-motivacion-pensamiento'],
      connections: [
        {
          label: 'Memoria ⇄ Motivación',
          desc: 'Recordar logros o experiencias significativas fortalece el impulso por actuar; a su vez, estar motivado mejora la atención y la codificación de nuevos recuerdos.'
        },
        {
          label: 'Motivación ⇄ Pensamiento',
          desc: 'El interés por alcanzar una meta estimula el análisis profundo, mientras que comprender una solución mediante el pensamiento aumenta la confianza y la persistencia.'
        },
        {
          label: 'Pensamiento ⇄ Memoria',
          desc: 'El pensamiento utiliza conocimientos recuperados de la memoria para razonar y, al organizar ideas nuevas, consolida aprendizajes más sólidos en la memoria a largo plazo.'
        }
      ]
    },
    memoria: {
      badge: 'Proceso psicológico básico',
      title: 'Memoria en la actividad humana',
      text: 'Aporta la base de experiencias, conceptos y procedimientos almacenados que permiten interpretar el presente sin partir desde cero en cada situación.',
      edges: ['edge-memoria-motivacion', 'edge-memoria-pensamiento'],
      connections: [
        {
          label: 'Relación con la Motivación',
          desc: 'Evocar metas personales y experiencias previas de éxito orienta el esfuerzo y mantiene el compromiso con el aprendizaje.'
        },
        {
          label: 'Relación con el Pensamiento',
          desc: 'Proporciona los conceptos, reglas y recuerdos necesarios para comparar información, razonar y construir respuestas fundamentadas.'
        }
      ]
    },
    motivacion: {
      badge: 'Proceso psicológico activador',
      title: 'Motivación en la actividad humana',
      text: 'Activa y sostiene la conducta dirigida a metas, regulando cuánta energía y constancia invierte la persona al aprender o enfrentar un problema.',
      edges: ['edge-memoria-motivacion', 'edge-motivacion-pensamiento'],
      connections: [
        {
          label: 'Relación con la Memoria',
          desc: 'Un alto nivel de interés facilita la atención sostenida y promueve una codificación más profunda y significativa de la información.'
        },
        {
          label: 'Relación con el Pensamiento',
          desc: 'Impulsa a analizar los problemas con mayor detenimiento, buscar estrategias alternativas y persistir hasta encontrar una solución.'
        }
      ]
    },
    pensamiento: {
      badge: 'Proceso psicológico superior',
      title: 'Pensamiento en la actividad humana',
      text: 'Transforma y organiza la información para razonar, evaluar alternativas, resolver problemas complejos y tomar decisiones conscientes.',
      edges: ['edge-memoria-pensamiento', 'edge-motivacion-pensamiento'],
      connections: [
        {
          label: 'Relación con la Memoria',
          desc: 'Al relacionar conceptos nuevos con saberes previos, reestructura los esquemas mentales y facilita su almacenamiento duradero.'
        },
        {
          label: 'Relación con la Motivación',
          desc: 'Planificar metas realistas y valorar los propios avances retroalimenta la motivación intrínseca y la autorregulación.'
        }
      ]
    }
  },

  caseFlowDetails: {
    memoria: '<strong>1. Memoria en acción:</strong> Al abrir sus apuntes y lecturas, el estudiante activa conocimientos previos y recupera definiciones clave, lo que le permite reconocer qué temas domina y cuáles debe reforzar.',
    motivacion: '<strong>2. Motivación en acción:</strong> Impulsado por su meta académica y el interés en su formación profesional, organiza un horario de estudio, evita distracciones y persiste aunque algunos temas resulten exigentes.',
    pensamiento: '<strong>3. Pensamiento en acción:</strong> En lugar de memorizar mecánicamente, compara teorías, formula ejemplos cotidianos, analiza preguntas tipo examen y construye respuestas argumentadas.',
    resultado: '<strong>Retroalimentación continua:</strong> Comprender los temas mediante el pensamiento fortalece la memoria a largo plazo y aumenta la seguridad personal, lo que a su vez renueva la motivación para futuras evaluaciones.'
  },

  quizQuestions: [
    {
      id: 1,
      topic: 'Memoria',
      question: '¿Cuáles son las tres fases fundamentales del proceso psicológico de la memoria?',
      options: [
        'Percepción, emoción y reflejo condicionado.',
        'Codificación, almacenamiento y recuperación.',
        'Dirección, intensidad y persistencia.',
        'Razonamiento, creatividad y lenguaje.'
      ],
      correctIndex: 1,
      explanation: 'La memoria opera mediante la codificación (registrar la información), el almacenamiento (conservarla en el tiempo) y la recuperación (evocarla cuando se requiere).'
    },
    {
      id: 2,
      topic: 'Motivación',
      question: 'Un estudiante decide repasar un tema difícil porque siente curiosidad genuina por comprender cómo funciona la mente humana. ¿Qué tipo de motivación predomina en este caso?',
      options: [
        'Motivación extrínseca.',
        'Motivación pasiva.',
        'Motivación intrínseca.',
        'Motivación involuntaria.'
      ],
      correctIndex: 2,
      explanation: 'La motivación intrínseca surge del interés personal, la curiosidad y la satisfacción propia que produce aprender, sin depender únicamente de recompensas externas.'
    },
    {
      id: 3,
      topic: 'Pensamiento',
      question: '¿Por qué el pensamiento se clasifica como un proceso psicológico superior?',
      options: [
        'Porque ocurre únicamente de forma automática sin conciencia del individuo.',
        'Porque se limita a recibir estímulos sensoriales del ambiente.',
        'Porque implica operaciones mentales complejas como razonar, analizar información, resolver problemas y tomar decisiones.',
        'Porque reemplaza completamente la necesidad de recordar experiencias previas.'
      ],
      correctIndex: 2,
      explanation: 'El pensamiento es un proceso superior porque elabora y transforma representaciones mentales complejas para razonar, analizar datos y tomar decisiones.'
    },
    {
      id: 4,
      topic: 'Motivación',
      question: 'Cuando una persona mantiene su esfuerzo durante varias semanas para prepararse para un examen universitario a pesar del cansancio, ¿qué componente de la motivación se evidencia principalmente?',
      options: [
        'Persistencia.',
        'Codificación sensorial.',
        'Memoria icónica.',
        'Olvido selectivo.'
      ],
      correctIndex: 0,
      explanation: 'La persistencia es el componente de la motivación que permite sostener la conducta y el esfuerzo en el tiempo frente a dificultades hasta lograr el objetivo.'
    },
    {
      id: 5,
      topic: 'Integración de procesos',
      question: '¿Cuál afirmación describe correctamente la relación entre la memoria, la motivación y el pensamiento en la vida cotidiana?',
      options: [
        'Funcionan de manera totalmente independiente y nunca se influyen entre sí.',
        'Siguen siempre un orden lineal rígido en el que uno termina antes de que empiece el siguiente.',
        'Trabajan de manera interdependiente y recíproca para que la persona aprenda, actúe y resuelva situaciones.',
        'Solo el pensamiento interviene en el aprendizaje universitario.'
      ],
      correctIndex: 2,
      explanation: 'La memoria, la motivación y el pensamiento interactúan de forma dinámica e interdependiente: se fortalecen mutuamente en cada actividad humana.'
    }
  ]
};
