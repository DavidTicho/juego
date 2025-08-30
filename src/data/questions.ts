// Simulación de datos cargados desde archivo de servidor
// Formato: pregunta|opcion1|opcion2|opcion3|opcion4|explicacion
// La opción1 es siempre la correcta

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const rawQuestions = [
  "¿Cuál es la principal ventaja de la energía solar?|Es renovable y no contamina|Es muy barata de instalar|Funciona igual de noche que de día|Requiere poco mantenimiento|La energía solar es renovable, no produce emisiones contaminantes y el sol es una fuente inagotable de energía.",
  
  "¿Qué tipo de energía mecánica tiene un objeto en movimiento?|Energía cinética|Energía potencial|Energía térmica|Energía química|La energía cinética es la energía que posee un objeto debido a su movimiento, calculada como ½mv².",
  
  "¿Cuál de estas NO es una energía renovable?|Carbón|Energía eólica|Energía solar|Energía hidroeléctrica|El carbón es un combustible fósil no renovable que se forma a partir de materia orgánica durante millones de años.",
  
  "¿Qué es la energía potencial gravitatoria?|Energía almacenada por la posición de un objeto|Energía por el movimiento de un objeto|Energía por la temperatura de un objeto|Energía por la deformación de un objeto|La energía potencial gravitatoria es la energía que tiene un objeto debido a su altura respecto a un punto de referencia (mgh).",
  
  "¿Cómo funcionan los aerogeneradores?|Convierten viento en electricidad|Almacenan energía del viento|Crean viento artificial|Purifican el aire|Los aerogeneradores aprovechan la energía cinética del viento para hacer girar sus aspas y generar electricidad mediante un generador.",
  
  "¿Qué principio físico aplica en las centrales hidroeléctricas?|Conversión de energía potencial a cinética|Fisión nuclear|Combustión de gas|Efecto fotovoltaico|El agua almacenada en altura (energía potencial) se libera y al caer adquiere velocidad (energía cinética) que mueve las turbinas.",
  
  "¿Cuál es la unidad de medida de la energía en el Sistema Internacional?|Joule (J)|Watt (W)|Voltio (V)|Newton (N)|El joule es la unidad estándar de energía en el SI. Un joule equivale al trabajo realizado por una fuerza de un newton a lo largo de un metro.",
  
  "¿Qué es la biomasa como fuente de energía?|Materia orgánica utilizada como combustible|Energía del movimiento del agua|Calor interno de la Tierra|Radiación electromagnética del sol|La biomasa incluye residuos orgánicos, madera, cultivos energéticos que se pueden quemar o fermentar para obtener energía.",
  
  "¿Cuándo un péndulo tiene máxima energía potencial?|En los extremos de su oscilación|En el punto más bajo|Cuando se mueve más rápido|Cuando está en reposo|En los extremos del movimiento, el péndulo está a máxima altura y velocidad cero, por lo que toda su energía es potencial.",
  
  "¿Qué ventaja tiene la energía geotérmica?|Es constante las 24 horas|Solo funciona de día|Requiere mucho viento|Es muy barata de instalar|La energía geotérmica aprovecha el calor interno constante de la Tierra, funcionando continuamente sin depender del clima.",
];

export const parseQuestions = (): Question[] => {
  return rawQuestions.map((line, index) => {
    const parts = line.split('|');
    const [question, option1, option2, option3, option4, explanation] = parts;
    
    // Crear array de opciones y mezclarlas aleatoriamente
    const options = [option1, option2, option3, option4];
    const correctAnswer = 0; // La primera opción es siempre la correcta en el formato original
    
    // Mezclar opciones manteniendo el índice de la respuesta correcta
    const shuffledData = shuffleOptionsWithCorrectIndex(options, correctAnswer);
    
    return {
      id: index + 1,
      question,
      options: shuffledData.options,
      correctAnswer: shuffledData.correctIndex,
      explanation
    };
  });
};

const shuffleOptionsWithCorrectIndex = (
  options: string[], 
  correctIndex: number
): { options: string[]; correctIndex: number } => {
  const correctOption = options[correctIndex];
  const shuffled = [...options];
  
  // Algoritmo Fisher-Yates para mezclar
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Encontrar la nueva posición de la respuesta correcta
  const newCorrectIndex = shuffled.findIndex(option => option === correctOption);
  
  return {
    options: shuffled,
    correctIndex: newCorrectIndex
  };
};

export const questions = parseQuestions();