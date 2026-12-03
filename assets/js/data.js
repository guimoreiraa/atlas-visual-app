/* Atlas Visual de Anestesiología — datos de la biblioteca
   Para agregar un mapa: copia el .webp en assets/mapas/ (+ miniatura en assets/mapas/th/)
   y agrega un objeto abajo. Nada más. */

window.VOLS = [
  { n: 1,  name: "Evaluación preanestésica y vía aérea", color: "#0E7C86" },
  { n: 2,  name: "Farmacología IV",          color: "#2F6E9E" },
  { n: 3,  name: "Monitorización y fisiología", color: "#7A5EA8" },
  { n: 4,  name: "Anestesia general",        color: "#B4562F" },
  { n: 5,  name: "Anestésicos locales",       color: "#3E7D52" },
  { n: 6,  name: "Crisis intraoperatorias", color: "#9A7B26" },
  { n: 7,  name: "Anestesia obstétrica",      color: "#185D6B" },
  { n: 8,  name: "Regional y dolor",         color: "#8A4B6B" },
  { n: 9,  name: "Crisis y emergencias",     color: "#A33A3A" },
  { n: 10, name: "Poblaciones especiales",   color: "#4A5A78" }
];

window.CATS = [
  "Vía aérea", "Preoperatorio", "Farmacología", "Monitorización", "ECG", "Regional",
  "Crisis", "Fluidos", "Obstetricia", "Dolor", "Fisiología", "General"
];

window.MAPS = [
  { id: "01", vol: 1, cat: "Fisiología", title: "Aporte y consumo de oxígeno",
    desc: "Por qué una SpO₂ alta no garantiza entrega de oxígeno a los tejidos.",
    tags: ["DO₂", "VO₂", "Anemia"], file: "01" },

  { id: "04", vol: 4, cat: "Monitorización", title: "De la señal a la decisión clínica",
    desc: "SpO₂ y capnografía: dos señales que no miden lo mismo.",
    tags: ["SpO₂", "CO₂", "Capnograma"], file: "04" },

  { id: "05", vol: 3, cat: "Monitorización", title: "Manguito de presión: técnica y limitaciones",
    desc: "Técnica, tamaño del manguito y los errores que cambian la conducta.",
    tags: ["PANI", "Técnica", "Errores"], file: "05" },

  { id: "07", vol: 3, cat: "ECG", title: "ECG perioperatorio: electricidad no es perfusión",
    desc: "El trazado muestra electricidad; la perfusión se interpreta aparte.",
    tags: ["Isquemia", "Arritmia", "ST"], file: "07" },

  { id: "08", vol: 8, cat: "Regional", title: "Anatomía del neuroeje: espacios y barreras",
    desc: "Epidural, subaracnoideo y las barreras que explican el bloqueo.",
    tags: ["Neuroaxial", "Epidural", "Intradural"], file: "08" },

  { id: "09", vol: 1, cat: "Fisiología", title: "Enfermedad hepática: síntesis, metabolismo y circulación",
    desc: "Síntesis, metabolismo y circulación en el paciente hepatópata.",
    tags: ["Hepatopatía", "Coagulación", "Volemia"], file: "09" },


  { id: "11", vol: 3, cat: "ECG", title: "Ritmo sinusal: reconocer el patrón de referencia",
    desc: "El patrón de referencia para leer cualquier ritmo.",
    tags: ["P", "QRS", "Frecuencia"], file: "11" },

  { id: "12", vol: 6, cat: "ECG", title: "Taquicardia ventricular monomórfica",
    desc: "Morfología, criterios y qué cambia en el quirófano.",
    tags: ["TV", "QRS ancho", "Inestabilidad"], file: "12" },


  { id: "14", vol: 2, cat: "Farmacología", title: "Absorción sistémica: el sitio cambia el pico",
    desc: "Por qué el sitio de infiltración cambia el pico plasmático.",
    tags: ["Absorción", "Cmax", "Adrenalina"], file: "14" },

  { id: "15", vol: 5, cat: "Crisis", title: "Sospecha de LAST: suspender la exposición y movilizar ayuda",
    desc: "Reconocer LAST temprano y actuar sin esperar el laboratorio.",
    tags: ["LAST", "Lípidos", "Algoritmo"], file: "15" },

  { id: "16", vol: 3, cat: "Fluidos", title: "Cristaloides: distribución y composición",
    desc: "Composición, distribución y qué cristaloide elegir.",
    tags: ["Fisiológico", "Balanceado", "Volemia"], file: "16" },

  { id: "17", vol: 10, cat: "Fisiología", title: "Obesidad: reserva, vía aérea y farmacología",
    desc: "Reserva funcional, vía aérea y farmacología en el obeso.",
    tags: ["IMC", "Reserva", "Dosis"], file: "17" },

  { id: "18", vol: 8, cat: "Dolor", title: "Dolor agudo: intensidad, función y mecanismo",
    desc: "Intensidad, función y mecanismo: no todo dolor es igual.",
    tags: ["EVA", "Multimodal", "Mecanismo"], file: "18" },


  /* ---- Volumen 01 · páginas 001–020 (agregadas el 02/12/2026) ---- */
  { id: "v01-p001", vol: 1, cat: "Preoperatorio", title: "Evaluación preanestésica: objetivos y estructura",
    desc: "Historia, examen, riesgo y plan: del paciente al plan anestésico individualizado.",
    tags: ["Preanestesia", "Riesgo", "Plan"], file: "v01-p001" },

  { id: "v01-p002", vol: 1, cat: "Preoperatorio", title: "Clasificación ASA: estado físico y riesgo",
    desc: "Las seis categorías ASA y el sufijo E: describen al paciente, no la cirugía.",
    tags: ["ASA", "Estado físico", "Emergencia"], file: "v01-p002" },

  { id: "v01-p003", vol: 1, cat: "Preoperatorio", title: "Historia clínica y antecedentes anestésicos",
    desc: "Antecedentes, anestesias previas, familia, alergias y hábitos que orientan el plan.",
    tags: ["Anamnesis", "Alergias", "Antecedentes"], file: "v01-p003" },

  { id: "v01-p004", vol: 1, cat: "Preoperatorio", title: "Evaluación cardiovascular preoperatoria",
    desc: "Condiciones activas, capacidad funcional y riesgo quirúrgico evaluados en conjunto.",
    tags: ["Cardiopatía", "Riesgo quirúrgico", "ECG"], file: "v01-p004" },

  { id: "v01-p005", vol: 1, cat: "Preoperatorio", title: "Capacidad funcional y reserva fisiológica",
    desc: "Cuánto esfuerzo tolera el paciente: METs, cómo preguntar y sus límites.",
    tags: ["MET", "Reserva", "Esfuerzo"], file: "v01-p005" },

  { id: "v01-p006", vol: 1, cat: "Preoperatorio", title: "Evaluación pulmonar y riesgo respiratorio",
    desc: "Factores del paciente y de la cirugía, apnea del sueño y optimización previa.",
    tags: ["EPOC", "Atelectasia", "Apnea del sueño"], file: "v01-p006" },

  { id: "v01-p007", vol: 1, cat: "Preoperatorio", title: "Ayuno preoperatorio y riesgo de aspiración",
    desc: "Proteger la vía aérea sin deshidratar: líquidos claros, sólidos y estómago lleno.",
    tags: ["Ayuno", "Aspiración", "Estómago lleno"], file: "v01-p007" },

  { id: "v01-p008", vol: 1, cat: "Preoperatorio", title: "Medicación habitual en el perioperatorio",
    desc: "Continuar, ajustar o suspender: una decisión fármaco por fármaco.",
    tags: ["Medicación crónica", "IECA", "Corticoides"], file: "v01-p008" },

  { id: "v01-p009", vol: 1, cat: "Preoperatorio", title: "Anticoagulantes y antiagregantes: equilibrio de riesgos",
    desc: "Entre la trombosis y el sangrado: stents, neuroeje y terapia puente.",
    tags: ["Anticoagulación", "Antiagregación", "Neuroeje"], file: "v01-p009" },

  { id: "v01-p010", vol: 1, cat: "Preoperatorio", title: "Diabetes: control glucémico perioperatorio",
    desc: "Evitar la hipoglucemia y la hiperglucemia: ayuno, insulina e iSGLT2.",
    tags: ["Glucemia", "Insulina", "iSGLT2"], file: "v01-p010" },

  { id: "v01-p011", vol: 1, cat: "Preoperatorio", title: "Exámenes complementarios: cuándo solicitarlos",
    desc: "Pedir solo cuando el resultado cambia la conducta.",
    tags: ["Laboratorio", "ECG", "Radiografía"], file: "v01-p011" },

  { id: "v01-p012", vol: 1, cat: "Preoperatorio", title: "Consentimiento informado en anestesia",
    desc: "Información, comprensión, capacidad y decisión libre: un diálogo, no solo una firma.",
    tags: ["Consentimiento", "Ética", "Documentación"], file: "v01-p012" },

  { id: "v01-p013", vol: 1, cat: "Vía aérea", title: "Anatomía de la vía aérea superior",
    desc: "Faringe, lengua, epiglotis, laringe e inervación con sus reparos clave.",
    tags: ["Anatomía", "Laringe", "Cricotiroidea"], file: "v01-p013" },

  { id: "v01-p014", vol: 1, cat: "Vía aérea", title: "Evaluación de la vía aérea: dificultad en múltiples tareas",
    desc: "Ventilar, oxigenar, intubar y acceder: cada tarea tiene sus predictores.",
    tags: ["Mallampati", "Predictores", "Ecografía"], file: "v01-p014" },

  { id: "v01-p015", vol: 1, cat: "Vía aérea", title: "Ventilación con mascarilla difícil: predictores",
    desc: "Predictores, sello, obstrucción y las maniobras que rescatan la ventilación.",
    tags: ["Mascarilla", "Cánula", "Dos manos"], file: "v01-p015" },

  { id: "v01-p016", vol: 1, cat: "Vía aérea", title: "Laringoscopia e intubación difícil: predictores",
    desc: "Cormack-Lehane, posición, videolaringoscopia y adyuvantes como el bougie.",
    tags: ["Cormack-Lehane", "Videolaringoscopia", "Bougie"], file: "v01-p016" },

  { id: "v01-p017", vol: 1, cat: "Vía aérea", title: "Preoxigenación y reserva de oxígeno",
    desc: "Ganar tiempo de apnea segura: capacidad residual funcional y oxigenación apneica.",
    tags: ["Preoxigenación", "CRF", "Apnea"], file: "v01-p017" },

  { id: "v01-p018", vol: 1, cat: "Vía aérea", title: "Dispositivos supraglóticos",
    desc: "Indicaciones, segunda generación, limitaciones y su papel en el rescate.",
    tags: ["Supraglótico", "Mascarilla laríngea", "Rescate"], file: "v01-p018" },

  { id: "v01-p019", vol: 1, cat: "Vía aérea", title: "Vía aérea difícil prevista: planificación",
    desc: "Plan A, B, C y D antes de empezar, e intubación despierto.",
    tags: ["Plan A-D", "Intubación despierto", "VAD"], file: "v01-p019" },

  { id: "v01-p020", vol: 1, cat: "Vía aérea", title: "No intubo, no oxigeno: acceso frontal del cuello",
    desc: "Reconocer la situación y la cricotiroidotomía con bisturí, bougie y tubo.",
    tags: ["NINO", "Cricotiroidotomía", "Emergencia"], file: "v01-p020" },

  /* ---- Volumen 02 · páginas 021–040 (agregadas el 02/12/2026) ---- */
  { id: "v02-p021", vol: 2, cat: "Farmacología", title: "Propofol: hipnosis y repercusión circulatoria",
    desc: "Del bolo a la infusión: redistribución, hipotensión y depresión respiratoria.",
    tags: ["Hipnóticos", "TIVA", "Hemodinamia"], file: "v02-p021" },

  { id: "v02-p022", vol: 2, cat: "Farmacología", title: "Farmacocinética aplicada: distribución y redistribución",
    desc: "Por qué un fármaco empieza y termina de actuar: compartimentos y vida media contextual.",
    tags: ["Compartimentos", "Redistribución", "Vida media"], file: "v02-p022" },

  { id: "v02-p023", vol: 2, cat: "Farmacología", title: "Etomidato: estabilidad hemodinámica y eje suprarrenal",
    desc: "Un inductor con poca repercusión circulatoria y efecto transitorio sobre el cortisol.",
    tags: ["Inductores", "Cortisol", "Hemodinamia"], file: "v02-p023" },

  { id: "v02-p024", vol: 2, cat: "Farmacología", title: "Ketamina: disociación, analgesia y efecto simpático",
    desc: "Antagonista NMDA: anestesia disociativa con respiración y reflejos conservados.",
    tags: ["NMDA", "Broncodilatación", "Analgesia"], file: "v02-p024" },

  { id: "v02-p025", vol: 2, cat: "Farmacología", title: "Tiopental y barbitúricos",
    desc: "Un inductor clásico: redistribución, protección cerebral y porfiria.",
    tags: ["Barbitúricos", "Inducción", "Porfiria"], file: "v02-p025" },

  { id: "v02-p026", vol: 2, cat: "Farmacología", title: "Benzodiacepinas: ansiolisis, amnesia y sedación",
    desc: "Calmar sin analgesiar: midazolam, depresión respiratoria y flumazenil.",
    tags: ["Midazolam", "GABA-A", "Flumazenil"], file: "v02-p026" },

  { id: "v02-p027", vol: 2, cat: "Farmacología", title: "Dexmedetomidina: sedación cooperativa",
    desc: "Agonista alfa-2: sedación con respiración espontánea, bradicardia e hipotensión.",
    tags: ["Alfa-2", "Sedación", "Intubación despierto"], file: "v02-p027" },

  { id: "v02-p028", vol: 2, cat: "Farmacología", title: "Opioides: receptores y efectos",
    desc: "Receptores mu, kappa y delta, sitios de acción, tolerancia y efectos sistémicos.",
    tags: ["Receptor mu", "Analgesia", "Tolerancia"], file: "v02-p028" },

  { id: "v02-p029", vol: 2, cat: "Farmacología", title: "Fentanilo, sufentanilo y remifentanilo",
    desc: "Opioides de inicio rápido: acumulación, rigidez y transición analgésica.",
    tags: ["Fentanilo", "Remifentanilo", "Infusión"], file: "v02-p029" },

  { id: "v02-p030", vol: 2, cat: "Farmacología", title: "Opioides de larga duración: morfina, hidromorfona y metadona",
    desc: "Analgesia prolongada con atención a metabolitos, función renal y QT.",
    tags: ["Morfina", "Metadona", "Insuficiencia renal"], file: "v02-p030" },

  { id: "v02-p031", vol: 2, cat: "Farmacología", title: "Efectos adversos de los opioides",
    desc: "La sedación avisa antes que la apnea: respiración, náuseas, prurito e íleo.",
    tags: ["Depresión respiratoria", "Náuseas", "Prurito"], file: "v02-p031" },

  { id: "v02-p032", vol: 2, cat: "Farmacología", title: "Naloxona: reversión de opioides",
    desc: "Titular para recuperar la ventilación sin perder toda la analgesia, y vigilar la renarcotización.",
    tags: ["Naloxona", "Reversión", "Renarcotización"], file: "v02-p032" },

  { id: "v02-p033", vol: 2, cat: "Farmacología", title: "Unión neuromuscular: fisiología aplicada",
    desc: "Acetilcolina, receptor nicotínico y acetilcolinesterasa: la base del bloqueo.",
    tags: ["Placa motora", "Acetilcolina", "Receptor nicotínico"], file: "v02-p033" },

  { id: "v02-p034", vol: 2, cat: "Farmacología", title: "Succinilcolina: despolarización y precauciones",
    desc: "Inicio rápido y corta duración: hiperpotasemia, pseudocolinesterasa e hipertermia maligna.",
    tags: ["Succinilcolina", "Hiperpotasemia", "Fasciculaciones"], file: "v02-p034" },

  { id: "v02-p035", vol: 2, cat: "Farmacología", title: "Bloqueantes neuromusculares no despolarizantes",
    desc: "Aminoesteroides y bencilisoquinolinas: elegir por inicio, duración y eliminación.",
    tags: ["Rocuronio", "Cisatracurio", "Hofmann"], file: "v02-p035" },

  { id: "v02-p036", vol: 2, cat: "Farmacología", title: "Monitorización del bloqueo neuromuscular",
    desc: "Tren de cuatro y relación TOF ≥ 0,9 para evitar la parálisis residual.",
    tags: ["TOF", "Parálisis residual", "Aductor del pulgar"], file: "v02-p036" },

  { id: "v02-p037", vol: 2, cat: "Farmacología", title: "Reversión del bloqueo: neostigmina y sugammadex",
    desc: "Revertir según la profundidad medida: efecto techo y encapsulación del rocuronio.",
    tags: ["Neostigmina", "Sugammadex", "Reversión"], file: "v02-p037" },

  { id: "v02-p038", vol: 2, cat: "Farmacología", title: "Náuseas y vómitos postoperatorios: profilaxis",
    desc: "Estimar el riesgo y combinar antieméticos con mecanismos distintos.",
    tags: ["NVPO", "Antieméticos", "Factores de riesgo"], file: "v02-p038" },

  { id: "v02-p039", vol: 2, cat: "Farmacología", title: "Vasopresores e inotrópicos en anestesia",
    desc: "Fenilefrina, efedrina, noradrenalina y adrenalina: tratar la causa de la hipotensión.",
    tags: ["Vasopresores", "Hipotensión", "Inotrópicos"], file: "v02-p039" },

  { id: "v02-p040", vol: 2, cat: "Farmacología", title: "Interacciones entre hipnóticos y opioides",
    desc: "Sinergia e isobologramas: menos de cada uno, más efecto juntos.",
    tags: ["Sinergia", "Isobolograma", "TIVA"], file: "v02-p040" },

  /* ---- Volumen 03 · páginas 041–060 (agregadas el 02/12/2026) ---- */
  { id: "v03-p041", vol: 3, cat: "Monitorización", title: "Monitorización estándar en anestesia",
    desc: "Oxigenación, ventilación, circulación y temperatura: el anestesiólogo es el primer monitor.",
    tags: ["Estándares", "Alarmas", "Capnografía"], file: "v03-p041" },

  { id: "v03-p042", vol: 3, cat: "Monitorización", title: "Pulsioximetría: principios y limitaciones",
    desc: "Luz roja e infrarroja, pletismografía, retraso e interferencias que engañan la lectura.",
    tags: ["SpO₂", "Pletismografía", "Carboxihemoglobina"], file: "v03-p042" },

  { id: "v03-p043", vol: 3, cat: "Monitorización", title: "Capnografía: la onda que confirma la ventilación",
    desc: "Fases de la onda, patrones anormales y confirmación de la intubación.",
    tags: ["EtCO₂", "Capnograma", "Intubación"], file: "v03-p043" },

  { id: "v03-p044", vol: 3, cat: "ECG", title: "ECG perioperatorio: ritmo, isquemia y electrolitos",
    desc: "Derivaciones DII y V5, segmento ST, potasio y artefactos del quirófano.",
    tags: ["Derivaciones", "ST", "Hiperpotasemia"], file: "v03-p044" },

  { id: "v03-p045", vol: 3, cat: "Monitorización", title: "Presión arterial: no invasiva e invasiva",
    desc: "Manguito, catéter arterial, nivel del transductor y calidad de la onda.",
    tags: ["PANI", "Línea arterial", "Transductor"], file: "v03-p045" },

  { id: "v03-p046", vol: 3, cat: "Fisiología", title: "Gasto cardíaco y sus determinantes",
    desc: "Frecuencia, precarga, contractilidad y poscarga en la curva de Frank-Starling.",
    tags: ["Gasto cardíaco", "Frank-Starling", "Poscarga"], file: "v03-p046" },

  { id: "v03-p047", vol: 3, cat: "Monitorización", title: "Respuesta a fluidos: monitorización dinámica",
    desc: "¿Aumentará el gasto con volumen? Variación de presión de pulso y elevación de piernas.",
    tags: ["VPP", "Precarga", "Elevación de piernas"], file: "v03-p047" },

  { id: "v03-p048", vol: 3, cat: "Monitorización", title: "Acceso venoso central y presión venosa central",
    desc: "Sitios, guía ecográfica, complicaciones e interpretación de la PVC.",
    tags: ["CVC", "PVC", "Ecografía"], file: "v03-p048" },

  { id: "v03-p049", vol: 3, cat: "Fisiología", title: "Ventilación y perfusión pulmonar",
    desc: "Relación V/Q, espacio muerto, shunt y vasoconstricción hipóxica.",
    tags: ["V/Q", "Shunt", "Espacio muerto"], file: "v03-p049" },

  { id: "v03-p050", vol: 3, cat: "Fisiología", title: "Curva de disociación de la hemoglobina",
    desc: "Desviaciones a derecha e izquierda, zona empinada y contenido de oxígeno.",
    tags: ["Hemoglobina", "P50", "Contenido de O₂"], file: "v03-p050" },

  { id: "v03-p051", vol: 3, cat: "General", title: "Ventilación mecánica intraoperatoria: modos",
    desc: "Control por volumen o por presión, modos asistidos, presiones y alarmas.",
    tags: ["Ventilación mecánica", "Presión meseta", "Modos"], file: "v03-p051" },

  { id: "v03-p052", vol: 3, cat: "General", title: "Ventilación protectora y PEEP",
    desc: "Volumen por peso ideal, PEEP, reclutamiento y presión de distensión.",
    tags: ["PEEP", "Reclutamiento", "Atelectasia"], file: "v03-p052" },

  { id: "v03-p053", vol: 3, cat: "Fisiología", title: "Gasometría arterial: lectura ácido-base",
    desc: "pH, origen, compensación y anion gap en pasos ordenados.",
    tags: ["Gasometría", "Anion gap", "Ácido-base"], file: "v03-p053" },

  { id: "v03-p054", vol: 3, cat: "Monitorización", title: "Temperatura e hipotermia perioperatoria",
    desc: "Redistribución, pérdidas de calor, consecuencias y prevención activa.",
    tags: ["Hipotermia", "Temperatura central", "Calentamiento"], file: "v03-p054" },

  { id: "v03-p055", vol: 3, cat: "Monitorización", title: "Profundidad anestésica: monitorización por EEG",
    desc: "Índices de hipnosis, supresión, despertar intraoperatorio y delirio.",
    tags: ["EEG", "BIS", "Despertar intraoperatorio"], file: "v03-p055" },

  { id: "v03-p056", vol: 3, cat: "Fisiología", title: "Fisiología cerebral: flujo y autorregulación",
    desc: "Presión de perfusión, autorregulación, CO₂ y presión intracraneal.",
    tags: ["Flujo cerebral", "PIC", "Autorregulación"], file: "v03-p056" },

  { id: "v03-p057", vol: 3, cat: "Fisiología", title: "Función renal y oliguria perioperatoria",
    desc: "Prerrenal, renal o posrenal: buscar la causa antes de tratar el número.",
    tags: ["Oliguria", "Lesión renal aguda", "Diuresis"], file: "v03-p057" },

  { id: "v03-p058", vol: 3, cat: "Fluidos", title: "Fluidoterapia: cristaloides y coloides",
    desc: "Compartimentos, glicocálix y el líquido correcto en el momento correcto.",
    tags: ["Cristaloides", "Coloides", "Glicocálix"], file: "v03-p058" },

  { id: "v03-p059", vol: 3, cat: "Fluidos", title: "Transfusión de hemoderivados",
    desc: "Glóbulos rojos, plasma, plaquetas, seguridad y reacciones transfusionales.",
    tags: ["Transfusión", "Hemoderivados", "Reacciones"], file: "v03-p059" },

  { id: "v03-p060", vol: 3, cat: "Fisiología", title: "Coagulación y pruebas viscoelásticas",
    desc: "Tromboelastografía, fibrinógeno y tratamiento dirigido del sangrado.",
    tags: ["TEG", "ROTEM", "Fibrinógeno"], file: "v03-p060" },

  /* ---- Volumen 04 · páginas 061–080 (agregadas el 02/12/2026) ---- */
  { id: "v04-p061", vol: 4, cat: "General", title: "Componentes de la anestesia general",
    desc: "Hipnosis, analgesia, inmovilidad y control autonómico: cada uno se evalúa por separado.",
    tags: ["Hipnosis", "Analgesia", "Inmovilidad"], file: "v04-p061" },

  { id: "v04-p062", vol: 4, cat: "General", title: "Anestesia balanceada: componentes e integración",
    desc: "Combinar agentes según el objetivo: la inmovilidad no demuestra hipnosis ni analgesia.",
    tags: ["Anestesia balanceada", "Componentes", "Integración"], file: "v04-p062" },

  { id: "v04-p063", vol: 4, cat: "General", title: "Preparación del quirófano y verificación del equipo",
    desc: "Máquina, aspiración, vía aérea, monitores y fármacos listos antes de que entre el paciente.",
    tags: ["Checklist", "Máquina", "Aspiración"], file: "v04-p063" },

  { id: "v04-p064", vol: 4, cat: "General", title: "Máquina de anestesia y circuito circular",
    desc: "Suministro de gases, vaporizador, válvulas unidireccionales y absorbente de CO₂.",
    tags: ["Máquina", "Vaporizador", "Absorbente"], file: "v04-p064" },

  { id: "v04-p065", vol: 4, cat: "General", title: "Inducción intravenosa: secuencia y cuidados",
    desc: "Monitorizar, preoxigenar, inducir, ventilar e intubar con seguridad.",
    tags: ["Inducción", "Preoxigenación", "Hipotensión"], file: "v04-p065" },

  { id: "v04-p066", vol: 4, cat: "Vía aérea", title: "Inducción de secuencia rápida",
    desc: "Asegurar la vía aérea con estómago lleno: preparación, secuencia y presión cricoidea.",
    tags: ["ISR", "Estómago lleno", "Presión cricoidea"], file: "v04-p066" },

  { id: "v04-p067", vol: 4, cat: "General", title: "Inducción inhalatoria",
    desc: "Dormir respirando: sevoflurano, fase de excitación y laringoespasmo.",
    tags: ["Sevoflurano", "Pediatría", "Laringoespasmo"], file: "v04-p067" },

  { id: "v04-p068", vol: 4, cat: "Farmacología", title: "Anestésicos inhalados: CAM y propiedades",
    desc: "Potencia, solubilidad sangre-gas y factores que reducen la CAM.",
    tags: ["CAM", "Solubilidad", "Halogenados"], file: "v04-p068" },

  { id: "v04-p069", vol: 4, cat: "Farmacología", title: "Sevoflurano y desflurano",
    desc: "Dos halogenados de uso actual: vía aérea, despertar e impacto ambiental.",
    tags: ["Sevoflurano", "Desflurano", "Impacto ambiental"], file: "v04-p069" },

  { id: "v04-p070", vol: 4, cat: "Farmacología", title: "Óxido nitroso",
    desc: "Analgesia rápida con limitaciones: espacios cerrados, hipoxia por difusión y vitamina B12.",
    tags: ["N₂O", "Neumotórax", "Hipoxia por difusión"], file: "v04-p070" },

  { id: "v04-p071", vol: 4, cat: "General", title: "Anestesia intravenosa total y perfusión controlada por objetivo",
    desc: "Mantener la anestesia sin gases: bombas TCI, ventajas y riesgos de la línea.",
    tags: ["TIVA", "TCI", "Propofol"], file: "v04-p071" },

  { id: "v04-p072", vol: 4, cat: "General", title: "Posicionamiento del paciente y prevención de lesiones",
    desc: "Nervios, ojos y puntos de presión en supino, prono, lateral y litotomía.",
    tags: ["Posición", "Lesión nerviosa", "Prono"], file: "v04-p072" },

  { id: "v04-p073", vol: 4, cat: "General", title: "Mantenimiento: ajustar la anestesia al estímulo",
    desc: "La cirugía no estimula siempre igual: signos de plano superficial y anticipación.",
    tags: ["Mantenimiento", "Estímulo", "Profundidad"], file: "v04-p073" },

  { id: "v04-p074", vol: 4, cat: "General", title: "Laparoscopia: efectos del neumoperitoneo",
    desc: "Respiración, absorción de CO₂, circulación, posición y complicaciones.",
    tags: ["Neumoperitoneo", "Trendelenburg", "CO₂"], file: "v04-p074" },

  { id: "v04-p075", vol: 4, cat: "General", title: "Anestesia ambulatoria",
    desc: "Selección, técnica de corta duración, analgesia y criterios de alta el mismo día.",
    tags: ["Ambulatoria", "Alta", "Selección"], file: "v04-p075" },

  { id: "v04-p076", vol: 4, cat: "Vía aérea", title: "Despertar y extubación",
    desc: "Criterios, extubación despierto o profunda y plan de rescate.",
    tags: ["Extubación", "Laringoespasmo", "Bloqueo residual"], file: "v04-p076" },

  { id: "v04-p077", vol: 4, cat: "General", title: "Recuperación postanestésica: vigilancia y alta",
    desc: "Traspaso estructurado, complicaciones frecuentes, escalas y criterios de alta.",
    tags: ["URPA", "Traspaso", "Escalas"], file: "v04-p077" },

  { id: "v04-p078", vol: 4, cat: "General", title: "Retraso del despertar",
    desc: "Fármacos, causas metabólicas y neurológicas: buscar la causa de forma ordenada.",
    tags: ["Despertar", "Hipoglucemia", "Bloqueo residual"], file: "v04-p078" },

  { id: "v04-p079", vol: 4, cat: "General", title: "Delirio postoperatorio",
    desc: "Factores de riesgo, formas hiperactiva e hipoactiva y prevención.",
    tags: ["Delirio", "Anciano", "Prevención"], file: "v04-p079" },

  { id: "v04-p080", vol: 4, cat: "General", title: "Seguridad en anestesia: listas de verificación y factores humanos",
    desc: "Lista quirúrgica, comunicación, etiquetado de fármacos y manejo de crisis.",
    tags: ["Seguridad", "Checklist", "Factores humanos"], file: "v04-p080" },

  /* ---- Volumen 05 · páginas 081–100 (agregadas el 02/12/2026) ---- */
  { id: "v05-p081", vol: 5, cat: "Farmacología", title: "Anestesia local: blanco neural y exposición sistémica",
    desc: "Canal de sodio, difusión neural y absorción sistémica: el mismo fármaco da beneficio local y riesgo sistémico.",
    tags: ["AL", "Canal de Na⁺", "Absorción"], file: "v05-p081" },
  { id: "v05-p082", vol: 5, cat: "Regional", title: "Fibra nerviosa: anatomía y conducción",
    desc: "Epineuro, perineuro y endoneuro, mielina y nódulos de Ranvier: qué debe atravesar el anestésico local.",
    tags: ["Nervio periférico", "Perineuro", "Ranvier"], file: "v05-p082" },
  { id: "v05-p083", vol: 5, cat: "Farmacología", title: "Mecanismo de acción: el canal de sodio",
    desc: "Forma no ionizada que atraviesa la membrana, forma ionizada que bloquea el canal y efecto del pH tisular.",
    tags: ["Canal de Na⁺", "pKa", "pH"], file: "v05-p083" },
  { id: "v05-p084", vol: 5, cat: "Farmacología", title: "Estructura química: ésteres y amidas",
    desc: "Anillo aromático, cadena intermedia y amina: metabolismo por colinesterasas o hepático y perfil alérgico.",
    tags: ["Ésteres", "Amidas", "Metabolismo"], file: "v05-p084" },
  { id: "v05-p085", vol: 5, cat: "Farmacología", title: "pKa, liposolubilidad y unión a proteínas",
    desc: "Tres propiedades que explican el inicio, la potencia y la duración del anestésico local.",
    tags: ["pKa", "Liposolubilidad", "Duración"], file: "v05-p085" },
  { id: "v05-p086", vol: 5, cat: "Regional", title: "Bloqueo diferencial: tipos de fibras",
    desc: "Fibras B, C, A delta y A alfa: orden habitual del bloqueo y analgesia con poco bloqueo motor.",
    tags: ["Fibras", "Bloqueo motor", "Analgesia"], file: "v05-p086" },
  { id: "v05-p087", vol: 5, cat: "Farmacología", title: "Absorción sistémica según el sitio de inyección",
    desc: "Intravenoso, intercostal, epidural, plexo braquial y subcutáneo: la vascularización decide el pico plasmático.",
    tags: ["Absorción", "Intercostal", "Dosis"], file: "v05-p087" },
  { id: "v05-p088", vol: 5, cat: "Farmacología", title: "Vasoconstrictores como coadyuvantes",
    desc: "Adrenalina: menos absorción, bloqueo más largo y dosis de prueba para detectar inyección intravascular.",
    tags: ["Adrenalina", "Dosis de prueba", "Coadyuvante"], file: "v05-p088" },
  { id: "v05-p089", vol: 5, cat: "Regional", title: "Coadyuvantes perineurales",
    desc: "Dexametasona y agonistas alfa-2 para prolongar el bloqueo: beneficios, efectos sistémicos y uso fuera de indicación.",
    tags: ["Dexametasona", "Dexmedetomidina", "Clonidina"], file: "v05-p089" },
  { id: "v05-p090", vol: 5, cat: "Farmacología", title: "Lidocaína",
    desc: "La amida más versátil: infiltración, tópica, bloqueos, Bier y vía intravenosa; metabolismo y toxicidad.",
    tags: ["Lidocaína", "Amida", "Bier"], file: "v05-p090" },
  { id: "v05-p091", vol: 5, cat: "Farmacología", title: "Bupivacaína y levobupivacaína",
    desc: "Bloqueo largo y potente con mayor cardiotoxicidad; levobupivacaína y presentaciones hiperbáricas.",
    tags: ["Bupivacaína", "Cardiotoxicidad", "Espinal"], file: "v05-p091" },
  { id: "v05-p092", vol: 5, cat: "Farmacología", title: "Ropivacaína y mepivacaína",
    desc: "Alternativas con perfiles distintos: analgesia larga con menos bloqueo motor y duración intermedia.",
    tags: ["Ropivacaína", "Mepivacaína", "Catéter"], file: "v05-p092" },
  { id: "v05-p093", vol: 5, cat: "Farmacología", title: "Cloroprocaína y anestésicos de acción corta",
    desc: "Éster de inicio rápido y duración corta: espinal ambulatoria, epidural urgente e interacciones.",
    tags: ["Cloroprocaína", "Éster", "Ambulatorio"], file: "v05-p093" },
  { id: "v05-p094", vol: 5, cat: "Regional", title: "Anestesia tópica y por infiltración",
    desc: "Cremas, aerosoles e infiltración de la herida: técnica, absorción en mucosas y suma de dosis.",
    tags: ["Tópica", "Infiltración", "Mucosas"], file: "v05-p094" },
  { id: "v05-p095", vol: 5, cat: "Crisis", title: "Toxicidad sistémica por anestésicos locales: reconocimiento",
    desc: "LAST: momento de aparición, signos neurológicos y cardiovasculares, presentación atípica y factores de riesgo.",
    tags: ["LAST", "Toxicidad", "Convulsiones"], file: "v05-p095" },
  { id: "v05-p096", vol: 5, cat: "Crisis", title: "Toxicidad sistémica: tratamiento y emulsión lipídica",
    desc: "Detener, pedir ayuda, oxigenar, controlar convulsiones y administrar emulsión lipídica según protocolo.",
    tags: ["LAST", "Emulsión lipídica", "Paro"], file: "v05-p096" },
  { id: "v05-p097", vol: 5, cat: "Crisis", title: "Prevención de la toxicidad sistémica",
    desc: "Dosis total, ecografía, aspiración e inyección fraccionada, vigilancia y emulsión lipídica disponible.",
    tags: ["LAST", "Prevención", "Ecografía"], file: "v05-p097" },
  { id: "v05-p098", vol: 5, cat: "Farmacología", title: "Alergia a anestésicos locales",
    desc: "Alergia verdadera rara: ésteres, conservantes, reacciones vasovagales y estudio por alergología.",
    tags: ["Alergia", "Ésteres", "Parabenos"], file: "v05-p098" },
  { id: "v05-p099", vol: 5, cat: "Farmacología", title: "Metahemoglobinemia",
    desc: "Prilocaína y benzocaína: cianosis resistente al oxígeno, sangre color chocolate, cooximetría y azul de metileno.",
    tags: ["Metahemoglobina", "Benzocaína", "Azul de metileno"], file: "v05-p099" },
  { id: "v05-p100", vol: 5, cat: "Dolor", title: "Lidocaína intravenosa como coadyuvante analgésico",
    desc: "Analgesia sistémica multimodal: menos opioide e íleo, protocolo, contraindicaciones y vigilancia de toxicidad.",
    tags: ["Lidocaína IV", "Multimodal", "Opioides"], file: "v05-p100" },

  /* ---- Volumen 06 · páginas 101–120 (agregadas el 02/12/2026) ---- */
  { id: "v06-p101", vol: 6, cat: "Crisis", title: "Manejo de crisis: liderazgo y comunicación",
    desc: "Declarar la crisis, un líder, comunicación en circuito cerrado y ayudas cognitivas para no fijarse en un diagnóstico.",
    tags: ["Liderazgo", "Circuito cerrado", "Equipo"], file: "v06-p101" },
  { id: "v06-p102", vol: 6, cat: "Crisis", title: "Hipertermia maligna: hipermetabolismo y reconocimiento",
    desc: "CO₂ que sube sin explicación, rigidez y potasio: desencadenantes, dantroleno y complicaciones.",
    tags: ["Hipertermia maligna", "Dantroleno", "Succinilcolina"], file: "v06-p102" },
  { id: "v06-p103", vol: 6, cat: "Crisis", title: "Anafilaxia perioperatoria",
    desc: "Bloqueantes neuromusculares, antibióticos, clorhexidina y látex: adrenalina temprana, soporte y triptasa.",
    tags: ["Anafilaxia", "Adrenalina", "Triptasa"], file: "v06-p103" },
  { id: "v06-p104", vol: 6, cat: "Vía aérea", title: "Laringoespasmo",
    desc: "Cierre reflejo de las cuerdas vocales: presión positiva, maniobra de Larson, profundizar y relajar.",
    tags: ["Laringoespasmo", "Larson", "Estridor"], file: "v06-p104" },
  { id: "v06-p105", vol: 6, cat: "Vía aérea", title: "Broncoespasmo intraoperatorio",
    desc: "Sibilancias y capnografía en aleta de tiburón: descartar causas mecánicas, profundizar y broncodilatar.",
    tags: ["Broncoespasmo", "Capnografía", "Broncodilatadores"], file: "v06-p105" },
  { id: "v06-p106", vol: 6, cat: "Vía aérea", title: "Aspiración pulmonar",
    desc: "Estómago lleno y reflujo: posición, aspiración de la faringe, asegurar la vía aérea y soporte respiratorio.",
    tags: ["Aspiración", "Estómago lleno", "Inducción"], file: "v06-p106" },
  { id: "v06-p107", vol: 6, cat: "Crisis", title: "Hipoxemia intraoperatoria: abordaje ordenado",
    desc: "Del suministro al alvéolo: oxígeno al 100 %, circuito, tubo, pulmón y circulación paso a paso.",
    tags: ["Hipoxemia", "Desaturación", "Algoritmo"], file: "v06-p107" },
  { id: "v06-p108", vol: 6, cat: "Crisis", title: "Hipotensión intraoperatoria: abordaje ordenado",
    desc: "Confirmar la medición y buscar la causa: anestesia, precarga, bomba, tono vascular u obstrucción.",
    tags: ["Hipotensión", "Precarga", "Vasopresores"], file: "v06-p108" },
  { id: "v06-p109", vol: 6, cat: "ECG", title: "Arritmias intraoperatorias",
    desc: "¿Es estable el paciente? Bradicardias, taquicardias de QRS estrecho y ancho y causas reversibles.",
    tags: ["Arritmias", "Bradicardia", "Cardioversión"], file: "v06-p109" },
  { id: "v06-p110", vol: 6, cat: "Crisis", title: "Paro cardíaco en el quirófano",
    desc: "Reanimación de calidad guiada por capnografía y búsqueda de causas perioperatorias anticipables.",
    tags: ["Paro", "RCP", "Capnografía"], file: "v06-p110" },
  { id: "v06-p111", vol: 6, cat: "Crisis", title: "Embolia gaseosa venosa",
    desc: "Posición sentada, neurocirugía y laparoscopia: caída del CO₂ espirado, inundar el campo y aspirar el aire.",
    tags: ["Embolia gaseosa", "CO₂ espirado", "Neurocirugía"], file: "v06-p111" },
  { id: "v06-p112", vol: 6, cat: "Crisis", title: "Embolia pulmonar perioperatoria",
    desc: "Trombo que sobrecarga el ventrículo derecho: signos bajo anestesia, ecocardiografía y tratamiento.",
    tags: ["Embolia pulmonar", "Ventrículo derecho", "Anticoagulación"], file: "v06-p112" },
  { id: "v06-p113", vol: 6, cat: "Crisis", title: "Neumotórax a tensión",
    desc: "Presiones altas, hipotensión y ruidos ausentes en un lado: ecografía, descompresión y drenaje.",
    tags: ["Neumotórax", "Descompresión", "Ecografía"], file: "v06-p113" },
  { id: "v06-p114", vol: 6, cat: "Crisis", title: "Hemorragia masiva y transfusión masiva",
    desc: "Activar el protocolo, controlar el sangrado, reposición equilibrada y evitar la tríada letal.",
    tags: ["Transfusión masiva", "Tríada letal", "Ácido tranexámico"], file: "v06-p114" },
  { id: "v06-p115", vol: 6, cat: "Crisis", title: "Hiperpotasemia aguda",
    desc: "Ondas T picudas y QRS ancho: calcio para proteger el corazón, redistribuir y eliminar el potasio.",
    tags: ["Potasio", "Calcio", "ECG"], file: "v06-p115" },
  { id: "v06-p116", vol: 6, cat: "Crisis", title: "Incendio en el quirófano",
    desc: "Oxidante, combustible e ignición: prevención y respuesta al fuego en la vía aérea y en el campo.",
    tags: ["Incendio", "Oxígeno", "Bisturí eléctrico"], file: "v06-p116" },
  { id: "v06-p117", vol: 6, cat: "General", title: "Despertar intraoperatorio",
    desc: "Conciencia durante la anestesia general: factores de riesgo, causas, EEG procesado y seguimiento.",
    tags: ["Despertar", "Conciencia", "EEG"], file: "v06-p117" },
  { id: "v06-p118", vol: 6, cat: "Crisis", title: "Isquemia miocárdica perioperatoria",
    desc: "Equilibrio entre aporte y demanda de oxígeno: detección, lesión silenciosa y control de frecuencia y presión.",
    tags: ["Isquemia", "Troponinas", "Segmento ST"], file: "v06-p118" },
  { id: "v06-p119", vol: 6, cat: "Crisis", title: "Fallo del suministro de oxígeno y del equipo",
    desc: "Cilindro de reserva, bolsa autoinflable y anestesia intravenosa cuando falla la máquina o la electricidad.",
    tags: ["Oxígeno", "Máquina de anestesia", "Bolsa autoinflable"], file: "v06-p119" },
  { id: "v06-p120", vol: 6, cat: "Crisis", title: "Después de la crisis: análisis y comunicación",
    desc: "Reunión del equipo, registro, comunicación honesta con el paciente, notificación y segunda víctima.",
    tags: ["Debriefing", "Comunicación", "Segunda víctima"], file: "v06-p120" },

  /* ---- Volumen 07 · páginas 121–140 (agregadas el 02/12/2026) ---- */
  { id: "v07-p121", vol: 7, cat: "Obstetricia", title: "Embarazo: cambios relevantes para la anestesia",
    desc: "Respiración, circulación, posición, vía aérea y neuroeje: menor margen y fisiología materna y fetal integradas.",
    tags: ["Embarazo", "Fisiología materna", "Reserva"], file: "v07-p121" },
  { id: "v07-p122", vol: 7, cat: "Obstetricia", title: "Compresión aortocava y posición materna",
    desc: "El útero grávido comprime la cava y la aorta: hipotensión, desplazamiento uterino izquierdo y cuña.",
    tags: ["Aortocava", "Decúbito lateral", "Hipotensión"], file: "v07-p122" },
  { id: "v07-p123", vol: 7, cat: "Vía aérea", title: "Vía aérea en la paciente embarazada",
    desc: "Edema, desaturación rápida y aspiración: rampa, preoxigenación, tubos pequeños y plan de rescate.",
    tags: ["Vía aérea obstétrica", "Preoxigenación", "Aspiración"], file: "v07-p123" },
  { id: "v07-p124", vol: 7, cat: "Obstetricia", title: "Fármacos y placenta",
    desc: "Qué atraviesa la placenta y qué no, atrapamiento iónico fetal y efectos en el recién nacido.",
    tags: ["Placenta", "Paso placentario", "Recién nacido"], file: "v07-p124" },
  { id: "v07-p125", vol: 7, cat: "Obstetricia", title: "Dolor del parto: vías nerviosas",
    desc: "Primera fase visceral T10–L1 y segunda fase somática S2–S4 por el nervio pudendo.",
    tags: ["Dolor del parto", "T10–L1", "Pudendo"], file: "v07-p125" },
  { id: "v07-p126", vol: 7, cat: "Obstetricia", title: "Analgesia epidural del parto",
    desc: "Catéter epidural lumbar con anestésico local diluido: beneficios, mantenimiento, contraindicaciones y vigilancia.",
    tags: ["Epidural", "Parto", "Analgesia"], file: "v07-p126" },
  { id: "v07-p127", vol: 7, cat: "Obstetricia", title: "Analgesia combinada espinal-epidural y alternativas",
    desc: "Técnica combinada, epidural con punción dural, opioides intravenosos, óxido nitroso y medidas no farmacológicas.",
    tags: ["Combinada", "Punción dural", "Óxido nitroso"], file: "v07-p127" },
  { id: "v07-p128", vol: 7, cat: "Obstetricia", title: "Analgesia epidural: fallas y complicaciones",
    desc: "Bloqueo insuficiente, hipotensión, inyección intravascular, bloqueo alto y otras complicaciones.",
    tags: ["Epidural", "Catéter", "Complicaciones"], file: "v07-p128" },
  { id: "v07-p129", vol: 7, cat: "Obstetricia", title: "Anestesia espinal para cesárea",
    desc: "Anestésico local hiperbárico con opioide, nivel torácico medio, efectos y plan alternativo.",
    tags: ["Cesárea", "Espinal", "Hiperbárico"], file: "v07-p129" },
  { id: "v07-p130", vol: 7, cat: "Obstetricia", title: "Hipotensión tras anestesia espinal en la cesárea",
    desc: "Bloqueo simpático: desplazamiento uterino, coprecarga y vasopresor profiláctico con fenilefrina o noradrenalina.",
    tags: ["Hipotensión", "Fenilefrina", "Cesárea"], file: "v07-p130" },
  { id: "v07-p131", vol: 7, cat: "Obstetricia", title: "Anestesia general para cesárea",
    desc: "Indicaciones, secuencia rápida, vía aérea difícil obstétrica, despertar intraoperatorio y atonía.",
    tags: ["Cesárea", "Secuencia rápida", "Anestesia general"], file: "v07-p131" },
  { id: "v07-p132", vol: 7, cat: "Obstetricia", title: "Cesárea urgente: comunicación y decisión",
    desc: "Clasificación de urgencia, reforzar el catéter epidural, espinal rápida o anestesia general.",
    tags: ["Cesárea urgente", "Comunicación", "Decisión"], file: "v07-p132" },
  { id: "v07-p133", vol: 7, cat: "Obstetricia", title: "Preeclampsia y eclampsia",
    desc: "Enfermedad sistémica del embarazo: signos de gravedad, sulfato de magnesio, plaquetas y vía aérea.",
    tags: ["Preeclampsia", "Magnesio", "Plaquetas"], file: "v07-p133" },
  { id: "v07-p134", vol: 7, cat: "Obstetricia", title: "Hemorragia posparto",
    desc: "Las cuatro T, reconocimiento temprano, uterotónicos, hemoderivados, fibrinógeno y ácido tranexámico.",
    tags: ["Hemorragia posparto", "Cuatro T", "Fibrinógeno"], file: "v07-p134" },
  { id: "v07-p135", vol: 7, cat: "Obstetricia", title: "Atonía uterina y uterotónicos",
    desc: "Oxitocina, ergometrina, prostaglandinas y medidas de segunda línea según las contraindicaciones.",
    tags: ["Atonía", "Oxitocina", "Carboprost"], file: "v07-p135" },
  { id: "v07-p136", vol: 7, cat: "Obstetricia", title: "Embolia de líquido amniótico",
    desc: "Colapso súbito periparto con hipoxemia y coagulopatía: diagnóstico clínico y soporte agresivo.",
    tags: ["Embolia amniótica", "Coagulopatía", "Colapso"], file: "v07-p136" },
  { id: "v07-p137", vol: 7, cat: "Obstetricia", title: "Paro cardíaco en la embarazada",
    desc: "Compresiones con desplazamiento uterino, vía aérea temprana e histerotomía de reanimación.",
    tags: ["Paro", "Histerotomía", "Embarazo"], file: "v07-p137" },
  { id: "v07-p138", vol: 7, cat: "Obstetricia", title: "Cefalea pospunción dural",
    desc: "Cefalea postural tras punción dural: factores de riesgo, tratamiento inicial y parche hemático epidural.",
    tags: ["Cefalea", "Parche hemático", "Punción dural"], file: "v07-p138" },
  { id: "v07-p139", vol: 7, cat: "Obstetricia", title: "Cirugía no obstétrica durante el embarazo",
    desc: "Dos pacientes en la misma mesa: oxigenación, presión, técnica regional y monitorización fetal.",
    tags: ["Embarazo", "Cirugía", "Flujo uteroplacentario"], file: "v07-p139" },
  { id: "v07-p140", vol: 7, cat: "Obstetricia", title: "Recién nacido: primeros minutos de vida",
    desc: "Calor, vía aérea y ventilación: evaluación inicial, pasos iniciales, Apgar y ventilación con mascarilla.",
    tags: ["Neonato", "Apgar", "Reanimación neonatal"], file: "v07-p140" }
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
