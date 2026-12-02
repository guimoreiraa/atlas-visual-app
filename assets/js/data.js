/* Atlas Visual de Anestesiología — datos de la biblioteca
   Para agregar un mapa: copia el .webp en assets/mapas/ (+ miniatura en assets/mapas/th/)
   y agrega un objeto abajo. Nada más. */

window.VOLS = [
  { n: 1,  name: "Oxigenación y fisiología", color: "#0E7C86", count: 22 },
  { n: 2,  name: "Farmacología IV",          color: "#2F6E9E", count: 21 },
  { n: 3,  name: "Vía aérea",                color: "#7A5EA8", count: 19 },
  { n: 4,  name: "Anestesia general",        color: "#B4562F", count: 20 },
  { n: 5,  name: "Monitorización no invasiva", color: "#3E7D52", count: 18 },
  { n: 6,  name: "Fluidos y cristaloides",   color: "#9A7B26", count: 21 },
  { n: 7,  name: "ECG y ritmos",             color: "#185D6B", count: 20 },
  { n: 8,  name: "Regional y dolor",         color: "#8A4B6B", count: 19 },
  { n: 9,  name: "Crisis y emergencias",     color: "#A33A3A", count: 21 },
  { n: 10, name: "Poblaciones especiales",   color: "#4A5A78", count: 19 }
];

window.CATS = [
  "Vía aérea", "Farmacología", "Monitorización", "ECG", "Regional",
  "Crisis", "Fluidos", "Obstetricia", "Dolor", "Fisiología", "General"
];

window.MAPS = [
  { id: "01", vol: 1, cat: "Fisiología", title: "Aporte y consumo de oxígeno",
    desc: "Por qué una SpO₂ alta no garantiza entrega de oxígeno a los tejidos.",
    tags: ["DO₂", "VO₂", "Anemia"], file: "01" },

  { id: "02", vol: 2, cat: "Farmacología", title: "Propofol: hipnosis y repercusión circulatoria",
    desc: "Del bolo a la infusión: redistribución, hipotensión y recuperación.",
    tags: ["Hipnóticos", "TIVA", "Hemodinamia"], file: "02" },

  { id: "03", vol: 3, cat: "Vía aérea", title: "Evaluación de la vía aérea: dificultad en múltiples tareas",
    desc: "Cuatro tareas distintas: mascarilla, supraglótico, intubación y rescate.",
    tags: ["VAD", "Mascarilla", "Rescate"], file: "03" },

  { id: "04", vol: 4, cat: "Monitorización", title: "De la señal a la decisión clínica",
    desc: "SpO₂ y capnografía: dos señales que no miden lo mismo.",
    tags: ["SpO₂", "CO₂", "Capnograma"], file: "04" },

  { id: "05", vol: 5, cat: "Monitorización", title: "Manguito de presión: técnica y limitaciones",
    desc: "Técnica, tamaño del manguito y los errores que cambian la conducta.",
    tags: ["PANI", "Técnica", "Errores"], file: "05" },

  { id: "07", vol: 7, cat: "ECG", title: "ECG perioperatorio: electricidad no es perfusión",
    desc: "El trazado muestra electricidad; la perfusión se interpreta aparte.",
    tags: ["Isquemia", "Arritmia", "ST"], file: "07" },

  { id: "08", vol: 8, cat: "Regional", title: "Anatomía del neuroeje: espacios y barreras",
    desc: "Epidural, subaracnoideo y las barreras que explican el bloqueo.",
    tags: ["Neuroaxial", "Epidural", "Intradural"], file: "08" },

  { id: "09", vol: 1, cat: "Fisiología", title: "Enfermedad hepática: síntesis, metabolismo y circulación",
    desc: "Síntesis, metabolismo y circulación en el paciente hepatópata.",
    tags: ["Hepatopatía", "Coagulación", "Volemia"], file: "09" },

  { id: "10", vol: 10, cat: "Obstetricia", title: "Embarazo: cambios relevantes para la anestesia",
    desc: "Los cambios del embarazo que reescriben dosis, tiempos y vía aérea.",
    tags: ["Obstetricia", "Vía aérea", "Farmacología"], file: "10" },

  { id: "11", vol: 7, cat: "ECG", title: "Ritmo sinusal: reconocer el patrón de referencia",
    desc: "El patrón de referencia para leer cualquier ritmo.",
    tags: ["P", "QRS", "Frecuencia"], file: "11" },

  { id: "12", vol: 7, cat: "ECG", title: "Taquicardia ventricular monomórfica",
    desc: "Morfología, criterios y qué cambia en el quirófano.",
    tags: ["TV", "QRS ancho", "Inestabilidad"], file: "12" },

  { id: "13", vol: 2, cat: "Farmacología", title: "Anestesia local: blanco neural y exposición sistémica",
    desc: "Blanco neural, toxicidad y exposición sistémica del anestésico local.",
    tags: ["AL", "Canal de Na⁺", "Toxicidad"], file: "13" },

  { id: "14", vol: 2, cat: "Farmacología", title: "Absorción sistémica: el sitio cambia el pico",
    desc: "Por qué el sitio de infiltración cambia el pico plasmático.",
    tags: ["Absorción", "Cmax", "Adrenalina"], file: "14" },

  { id: "15", vol: 9, cat: "Crisis", title: "Sospecha de LAST: suspender la exposición y movilizar ayuda",
    desc: "Reconocer LAST temprano y actuar sin esperar el laboratorio.",
    tags: ["LAST", "Lípidos", "Algoritmo"], file: "15" },

  { id: "16", vol: 6, cat: "Fluidos", title: "Cristaloides: distribución y composición",
    desc: "Composición, distribución y qué cristaloide elegir.",
    tags: ["Fisiológico", "Balanceado", "Volemia"], file: "16" },

  { id: "17", vol: 10, cat: "Fisiología", title: "Obesidad: reserva, vía aérea y farmacología",
    desc: "Reserva funcional, vía aérea y farmacología en el obeso.",
    tags: ["IMC", "Reserva", "Dosis"], file: "17" },

  { id: "18", vol: 8, cat: "Dolor", title: "Dolor agudo: intensidad, función y mecanismo",
    desc: "Intensidad, función y mecanismo: no todo dolor es igual.",
    tags: ["EVA", "Multimodal", "Mecanismo"], file: "18" },

  { id: "19", vol: 9, cat: "Crisis", title: "Hipertermia maligna: hipermetabolismo y reconocimiento",
    desc: "Hipermetabolismo, signos tempranos y reconocimiento.",
    tags: ["HM", "Dantroleno", "Halogenados"], file: "19" },

  { id: "20", vol: 4, cat: "General", title: "Anestesia balanceada: componentes e integración",
    desc: "Hipnosis, analgesia, relajación y el porqué de cada componente.",
    tags: ["Hipnosis", "Analgesia", "Relajación"], file: "20" }
];

window.BONOS = [
  { n: 1, title: "Atlas de Farmacología Anestésica y Farmacocinética",
    desc: "Compara anestésicos intravenosos e inhalatorios y conecta farmacocinética con inicio y duración del efecto.",
    value: "US$ 7.90", icon: "flask" },
  { n: 2, title: "Guía de Anestesia Regional y Bloqueos Guiados por Ecografía",
    desc: "Asocia la imagen ecográfica con los reparos anatómicos de los bloqueos que más se preguntan.",
    value: "US$ 6.90", icon: "wave" },
  { n: 3, title: "Manual de Bolsillo de Anestesia Obstétrica y Pediátrica",
    desc: "Lado a lado, lo que cambia entre la anestesia obstétrica y la pediátrica.",
    value: "US$ 5.90", icon: "baby" },
  { n: 4, title: "Guía de Crisis Anestésicas y Emergencias en el Quirófano",
    desc: "Crisis organizadas por escenario: signos, conceptos y protocolos en una sola página.",
    value: "US$ 8.90", icon: "alert" }
];
