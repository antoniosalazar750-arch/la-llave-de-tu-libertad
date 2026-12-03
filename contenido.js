/* CONTENIDO — "La llave de tu libertad", de Alejandra Vargas (WAS Editorial) */
window.APP = {
  config: {
    app: "Ale",
    wa: "525537482872",
    endpoint: "",           // URL del Apps Script (registro, pedidos y métricas)
    comunidad: "",          // enlace del grupo de WhatsApp de Ale
    registro: true,
    sitio: "la-llave-de-tu-libertad.vercel.app",
    firmado: "libro.html#pedido",
    editorial: "https://waseditorial.com/bookstore/#!/La-llave-de-tu-libertad/p/873497054",
    amz: "", ml: ""
  },

  libro: {
    titulo: "La llave de tu libertad",
    subtitulo: "Rompe las cadenas invisibles que te mantienen atrapada y recupera la libertad para la que naciste",
    autor: "Alejandra Vargas",
    autorCorto: "Ale",
    editorial: "WAS Editorial",
    precio: "$379",
    portada: "libro.jpg",
    portadaCompacta: true,
    gancho: "Una injusticia llevó a Alejandra a prisión, y ahí descubrió que llevaba años encerrada dentro de sí misma. Este libro te ayuda a reconocer tus cadenas invisibles y a romperlas una por una.",
    fraseFinal: { t: "Toda prisión tiene barrotes, pero también tiene una puerta.", r: "Alejandra Vargas" },
    actos: [],
    evento: null
  },

  prensa: null,
  tienda: null,

  acompanamiento: {
    kicker: "No estás sola",
    titulo: "Únete a la comunidad de Ale",
    texto: "En la comunidad de WhatsApp Ale comparte reflexiones, ejercicios del libro y avisos de sus próximas actividades. Un espacio para caminar hacia tu libertad acompañada.",
    boton: "Entrar al grupo de WhatsApp",
    enviar: "Quiero unirme"
  },

  landing: {
    prefijo: "PL",
    titular: "La llave de tu libertad",
    bajada: "Rompe las cadenas invisibles que te mantienen atrapada y recupera la libertad para la que naciste.",
    testBoton: "Haz el test del libro",
    paraQuienTitulo: "Este libro es para ti si…",
    paraQuien: [
      "Sientes que una parte de ti vive atrapada.",
      "Has permanecido en relaciones que te lastiman por miedo a estar sola.",
      "Callas para evitar conflictos, aunque por dentro te pese.",
      "Dudas de tu valor y sientes que debes demostrar todo el tiempo que eres suficiente.",
      "Vives intentando cumplir las expectativas de los demás."
    ],
    historia: {
      titulo: "Una injusticia la llevó a prisión. Ahí descubrió su verdadera cárcel",
      parrafos: [
        "Alejandra creció libre en un rancho, trepando el árbol del que todos decían que se secaría si una niña subía. El árbol nunca se secó. Pero poco a poco aprendió a callar, a tener miedo, a buscar aprobación y a cargar culpas que no eran suyas.",
        "Años después, una injusticia la llevó a prisión. Ahí conoció personas que, aun privadas de su libertad, conservaban una paz que ella había perdido hacía mucho, y entendió que llevaba años encerrada dentro de sí misma.",
        "Su encuentro con Dios y un largo camino de sanación le enseñaron que su historia explica parte de su vida, pero no define quién es. Hoy es autora y conferencista, e inspira a mujeres y familias a romper creencias limitantes y descubrir el propósito que Dios puso en sus vidas.",
        "En este libro te acompaña a reconocer tus cadenas una por una, con once llaves de la libertad: ejercicios prácticos para empezar a romperlas."
      ]
    },
    cita: { t: "Tu historia no termina donde comenzó tu dolor.", r: "Alejandra Vargas" },
    capitulosTitulo: "Trece capítulos y once llaves",
    capitulosIntro: "Cada capítulo une su historia con una enseñanza, y a lo largo del libro encontrarás once llaves de la libertad: ejercicios para romper tus cadenas una por una.",
    capitulos: [
      [1, "La niña que nació libre", "Quién eras antes del miedo, la culpa y el silencio."],
      [2, "Las cadenas invisibles", "Cómo se forman las prisiones que nadie puede ver."],
      [3, "La cadena del miedo", "Cuando el miedo empieza a decidir por ti."],
      [4, "La cadena del rechazo", "Creer que debes cambiar para ser amada."],
      [5, "La cadena de la culpa", "Cargar un peso que nunca fue tuyo."],
      [6, "La cadena de la inferioridad", "La mentira de tener que demostrar tu valor."],
      [7, "La sentencia que firmé sin darme cuenta", "Las creencias que terminan gobernando tu vida."],
      [8, "Volver al origen", "Mirar a la niña que fuiste para entender a la mujer que eres."],
      [9, "Un guion invisible", "La historia que repites sin haberla elegido."],
      [10, "Reescribir mi programación interna", "Tu mente no está condenada a repetir el pasado."],
      [11, "La historia que te cuentas todos los días", "La conversación que tienes contigo cada día."],
      [12, "La mujer que estoy eligiendo ser", "Construir quién eres con cada decisión."],
      [13, "La libertad también se entrena", "Pequeños pasos diarios que te alejan de la prisión."]
    ],
    testTitulo: "¿Qué cadena invisible te mantiene atrapada?",
    testTexto: "15 frases, tres minutos. Descubre qué cadena es la que hoy más te pesa y con qué llave del libro empezar a romperla.",
    pedidoTitulo: "Pide tu libro firmado y dedicado por Alejandra",
    pedidoTexto: "Alejandra lo dedica a mano para ti o para la persona que elijas, y te lo enviamos a donde estés.",
    precios: {
      uno: { precio: "$379", pago: "https://mpago.la/1MrekJu", nota: "El precio ya incluye el envío. Al pagar, manda tu comprobante por el mismo WhatsApp." }
    },
    envio: "envío incluido",
    entregaLocal: "",
    combo: null,
    faq: [
      ["¿Cuánto cuesta el envío?", "Nada extra: los $379 ya incluyen el envío por paquetería a todo México."],
      ["¿Cómo pago?", "Con tarjeta o transferencia a través de Mercado Pago. Al enviar tu pedido aparece el botón de pago, y también te mandamos el enlace por WhatsApp."],
      ["¿Cuándo lo envían?", "Lo dedicamos y lo enviamos por paquetería en cuanto se confirma tu pago."],
      ["¿Puedo regalarlo?", "Sí. Escribe el nombre de la persona en la dedicatoria y la dirección donde quieres que llegue."],
      ["¿Lo puedo comprar sin dedicatoria?", "Sí, en línea directo en la tienda de WAS Editorial. El botón está arriba de estas preguntas."]
    ],
    redes: [["Instagram", "https://www.instagram.com/alevargas.finanzas"]]
  },

  escena: "escena.jpg",
  escenaSombra: 0.55,
  logo: "llave-dorada.png",
  logoClaro: "llave-blanca.png",

  textos: {
    empezar: "Comenzar",
    resultado: "la cadena que hoy más te pesa es",
    caja1: "Tu cadena",
    caja2: "Lo que tu llave libera",
    tarjeta: "La cadena que hoy reconozco",
    tarjeta2: "Lo que elijo liberar",
    ritualTitulo: "7 días para empezar a romperla",
    nota: "Nombrar una cadena es el primer acto de libertad.",
    firmado: "Pide tu ejemplar dedicado · $379",
    notaIntro: "Un ejercicio de reflexión basado en el libro. No es un diagnóstico.",
    pieLegal: "Ejercicio de reflexión basado en el libro; no es un diagnóstico ni sustituye la atención de un profesional de la salud mental."
  },

  etiquetas: { inicio: "La llave de tu libertad", preguntas: "Reconoce tus cadenas", resultado: "Tu cadena", ritual: "Tu camino de libertad" },

  tema: { cielo1: "#241c13", cielo2: "#5a4426", cielo3: "#d4a256", fuerte: "#4a3620", acento: "#a97b2e", suave: "#efdcb6", texto: "#2a231c", fondo: "#faf5ec" },

  ritual: [
    ["Nombra tu cadena", "Escribe en una sola frase cómo se ve {nombreMin} en tu vida hoy. Una cadena que se nombra empieza a perder fuerza."],
    ["{tecnica} · 1", "{paso1}"],
    ["{tecnica} · 2", "{paso2}"],
    ["{tecnica} · 3", "{paso3}"],
    ["Cambia la conversación", "Durante un día, observa cómo te hablas. Cuando aparezca una frase que te limite, pregúntate: ¿esta voz habla desde el miedo o desde el amor? ¿Qué le diría a una niña que pensara lo mismo?"],
    ["Lee el capítulo {cap}", "“{capTitulo}”. Subraya la frase que más te hable."],
    ["Un paso hacia tu libertad", "Piensa solo en las próximas 24 horas: ¿qué haría la mujer en la que te estás convirtiendo? Elige una acción pequeña y hazla hoy."]
  ],

  intro: {
    titulo: "¿Qué cadena invisible te mantiene atrapada?",
    texto: "15 frases, tres minutos. Descubre cuál de las cadenas del libro te pesa más hoy y con qué llave empezar a romperla.",
    verso: { t: "Toda prisión tiene barrotes, pero también tiene una puerta.", r: "Alejandra Vargas, La llave de tu libertad" }
  },

  escala: ["Nada", "A veces", "Mucho, así me siento"],

  resultados: {
    M: {
      nombre: "La cadena del miedo", define: "Cuando el miedo decide qué decir, qué callar y qué sueños abandonar",
      nace: "Decidir desde tu voz, no desde el miedo",
      cap: 3, capTitulo: "La cadena del miedo",
      reflexion: "Aprendiste a estar alerta para mantenerte a salvo, y con los años el miedo empezó a tomar decisiones por ti. Lo llamaste prudencia, madurez o forma de ser. Pero no eres tú: es una cadena que un día entró para protegerte y se quedó.",
      cita: "El miedo nació para protegernos del peligro, no para impedirnos vivir.",
      verso: null,
      tecnica: { titulo: "Nombra tu miedo", pasos: [
        "Completa por escrito: “La situación que más miedo me da enfrentar es…” y “La decisión que llevo más tiempo postergando es…”. No te juzgues; solo nómbralas.",
        "Frente a cada respuesta pregúntate: ¿esto me protege de un peligro real o me está impidiendo vivir? El miedo puede explicar tus decisiones, pero no tiene derecho a tomarlas por ti.",
        "Piensa solo en las próximas 24 horas y da un paso pequeño hacia esa decisión que has postergado. No tiene que ser el paso completo; tiene que ser tuyo."] },
      audio: ""
    },
    R: {
      nombre: "La cadena del rechazo", define: "Creer que debes cambiar para ser amada",
      nace: "Aceptarte sin pedir permiso",
      cap: 4, capTitulo: "La cadena del rechazo",
      reflexion: "En algún momento creíste que el amor dependía de cómo te portaras. Desde entonces escondes partes de ti para agradar y pones la aprobación de otros antes que tu paz. El rechazo más doloroso es el que aprendiste a ejercer sobre ti misma.",
      cita: "El amor verdadero nunca exige que renuncies a quien eres.",
      verso: null,
      tecnica: { titulo: "Deja de negociar con tu esencia", pasos: [
        "Completa por escrito: “La persona a la que más he intentado complacer es…” y “La parte de mí que escondo para que me acepten es…”.",
        "Cuando aparezca la voz que te dice que debes cambiar para ser querida, pregúntate: ¿esta voz habla desde el miedo o desde el amor? ¿Qué le diría a una niña que pensara lo mismo?",
        "Esta semana elige una vez tu paz antes que la aprobación: di lo que piensas, muestra eso que escondes o deja de hacer algo que solo haces para agradar."] },
      audio: ""
    },
    S: {
      nombre: "La cadena del silencio", define: "Callar lo que sientes para no incomodar",
      nace: "Volver a escuchar tu propia voz",
      cap: 1, capTitulo: "La niña que nació libre",
      reflexion: "Aprendiste que callar parecía más seguro que hablar: medir tus palabras, guardar tus lágrimas y dudar de lo que sentías. Pero tu intuición nunca estuvo equivocada. Tu voz importa y tu incomodidad merece ser escuchada.",
      cita: "El primer paso para recuperar la libertad es volver a escuchar nuestra propia voz.",
      verso: null,
      tecnica: { titulo: "Vuelve al lugar donde comenzó todo", pasos: [
        "Cierra los ojos y recuerda el lugar donde te sentías libre de niña. Escribe cómo eras, qué soñabas y qué disfrutabas sin miedo al qué dirán.",
        "Escríbele una carta a esa niña con lo que necesitó escuchar y quizá nadie le dijo: “Confía en lo que sientes”, “tu voz importa”, “no había nada malo en ti”. Pueden ser tres líneas o tres páginas.",
        "Escribe con tu puño y letra: “Hoy decido volver a buscar a la persona que era antes de que el miedo me enseñara a esconderme”. Y esta semana pon un límite donde antes guardabas silencio."] },
      audio: ""
    },
    C: {
      nombre: "La cadena de la culpa", define: "Cargar responsabilidades y pesos que nunca fueron tuyos",
      nace: "Soltar el peso que no te pertenece",
      cap: 5, capTitulo: "La cadena de la culpa",
      reflexion: "Te cuesta decir no, pides perdón aunque no haga falta y sientes que es tu deber que todos estén bien. Así cargas una deuda que nunca se termina de pagar. Elegirte no es traicionar a nadie y poner límites no es falta de amor.",
      cita: "La responsabilidad nos ayuda a crecer y la culpa nos mantiene atrapados.",
      verso: null,
      tecnica: { titulo: "Devuelve el peso que nunca te perteneció", pasos: [
        "Busca un lugar tranquilo, respira profundo y escribe aquello por lo que todavía te sientes culpable.",
        "Pregúntate con honestidad: ¿en realidad era mi responsabilidad? ¿Estoy cargando emociones que pertenecen a otra persona? ¿Qué culpa sigo sosteniendo por miedo a decepcionar a alguien?",
        "Al final de la hoja escribe: “Hoy decido devolver aquello que nunca me perteneció”, y léelo en voz alta."] },
      audio: ""
    },
    I: {
      nombre: "La cadena de la inferioridad", define: "Sentir que debes demostrar tu valor todo el tiempo",
      nace: "Recordar el valor que siempre tuviste",
      cap: 6, capTitulo: "La cadena de la inferioridad",
      reflexion: "Detrás de tus logros hay una pregunta: ¿qué tengo que hacer para ser suficiente? Cada diploma o aplauso calma esa voz un momento, y luego vuelve. Tu valor no comenzó con un reconocimiento; existe desde el día en que naciste.",
      cita: "No necesitas demostrar tu valor, sino recordarlo.",
      verso: null,
      tecnica: { titulo: "Deja de demostrar y empieza a recordar", pasos: [
        "Responde por escrito: ¿en qué áreas de mi vida sigo intentando demostrar que soy suficiente? ¿Qué logro esperaba que por fin me hiciera sentir valiosa?",
        "Pregúntate: ¿qué ocurre dentro de mí cuando nadie reconoce mi esfuerzo? Si mañana desaparecieran todos mis títulos y logros, ¿seguiría creyendo que tengo valor?",
        "Escribe y lee despacio: “Hoy dejo de buscar mi valor en lo que hago. Hoy elijo reconocer el valor que siempre ha vivido dentro de mí”."] },
      audio: ""
    }
  },

  reactivos: [
    ["M", "Muchas de mis decisiones las toma el miedo, aunque no lo diga."],
    ["R", "Me importa demasiado lo que los demás piensan de mí."],
    ["S", "Me quedo callada para no incomodar a nadie."],
    ["C", "Me cuesta muchísimo decir que no sin sentirme culpable."],
    ["I", "Siento que tengo que demostrar todo el tiempo lo que valgo."],
    ["M", "Hay una decisión importante que llevo mucho tiempo posponiendo."],
    ["R", "Escondo partes de mí para agradar o para que me acepten."],
    ["S", "Guardo lo que siento, aunque por dentro me pese."],
    ["C", "Pido perdón incluso cuando no hice nada malo."],
    ["I", "Cuando logro algo, enseguida busco otra meta para sentirme suficiente."],
    ["M", "Prefiero no intentar algo antes que arriesgarme a equivocarme."],
    ["R", "Siento que tengo que cambiar para que me quieran."],
    ["S", "Dudo de mi intuición aunque algo me diga que no está bien."],
    ["C", "Siento que es mi responsabilidad que todos a mi alrededor estén bien."],
    ["I", "Me siento menos que los demás, aunque no lo diga."]
  ],

  credito: null
};
