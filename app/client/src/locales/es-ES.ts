// Spain's override of `es` (plans/15a-ui-translation.md, LUI-5, D-78): only the leaves that differ,
// merged over `es` at boot. «vosotros» for the players, «vídeo», Peninsular wording.
import type { Override } from "./es.ts";

export const esES = {
  overlay: {
    /** `es`: «Presiona» (decision 59). */
    confirm: "¿Seguro? Pulsa otra vez",
    media: "Audio y vídeo de las preguntas",
  },
  bundles: {
    titleMany: "¿Qué preguntas jugáis?",
  },
  choice: {
    titleMany: "¿Cómo jugáis?",
  },
  seat: {
    lostBody: "Reconectadlo o usad otro mando libre.",
  },
  consent: {
    title: "¿Nos ayudáis a mejorar el juego?",
    body: "Si aceptáis, al cerrarse el juego envía datos anónimos de las partidas: qué preguntas se respondieron, si bien o mal, nivel, dificultad y comodines.",
    change: "Lo podéis cambiar en el menú.",
  },
  rules: {
    endless: {
      goal: "Sin niveles y sin final: jugad todo el tiempo que queráis.",
      end: "Salid desde el menú (Esc) para ver vuestros puntos.",
    },
    endlessCoop: {
      points: "Una sola puntuación del equipo: correcta = dificultad², incorrecta = −1.",
      end: "Nadie queda fuera. Salid desde el menú (Esc) para ver el resultado.",
    },
    endlessCompetitive: {
      ranks: "Las preguntas usan la dificultad media de todos. El puesto sigue los puntos; los empates comparten puesto.",
      end: "Salid desde el menú (Esc): la clasificación queda final.",
    },
    endlessTimed: {
      claim: "Competid con los demás: quien pulse su botón primero se queda con la pregunta.",
    },
    solo: {
      goal: "Subid {levels} niveles, solos o como un solo equipo.",
      win: "Responded bien en el nivel {levels} para ganar la partida.",
    },
    gamemaster: {
      media: "Las preguntas de vídeo y audio se pueden activar o apagar.",
    },
    timed: {
      claim: "Competid con los demás: quien pulse su botón primero se queda con la pregunta y tiene {claim} segundos para responder.",
      hearts: "Un jugador que no ha dado ninguna respuesta correcta en una ronda pierde un corazón. Todos empiezan con {lives} corazones.",
      out: "Un jugador que ha perdido todos sus corazones queda fuera.",
    },
  },
  flag: {
    pickerTitle: "Escribid una nota",
    copyFailed: "No se ha podido copiar: seleccionad el texto y copiadlo.",
    sendOffline: "Sin conexión: no se ha podido enviar.",
    sendTomorrow: "Demasiados envíos: probad mañana.",
    sendFailed: "No se ha podido enviar.",
  },
  credits: {
    media: "Imágenes, audio y vídeo de las preguntas",
    video: "Vídeo",
    achievements: "Iconos de logros de Steam",
    failed: "No se han podido cargar los créditos.",
  },
  mods: {
    crashed: "El último inicio con mods no terminó. Se ha iniciado sin mods. Activos entonces: {mods}.",
    crashedUnknown: "El último inicio con mods no terminó. Se ha iniciado sin mods.",
    failed: "No se ha podido guardar la lista de mods.",
    warning: {
      load_failed: "El script no ha cargado",
      setup_failed: "Ha fallado al iniciar",
      timeout: "Ha tardado demasiado en iniciar",
      hook_failed: "Un cambio del mod ha fallado",
    },
    held: { one: "1 mod encontrado, apagado hasta que lo permitáis", other: "{n} mods encontrados, apagados hasta que los permitáis" },
    empty: "No hay mods. Suscribíos a mods en el Workshop de Steam o poned carpetas de mods en la carpeta local de mods; la guía de modding explica dónde.",
    notice: {
      body: "Los mods los hacen otros jugadores y ejecutan código con el mismo acceso que el juego: partida guardada, logros y funciones de Steam. Encended solo mods de confianza.",
    },
  },
  joker: {
    skip: { rule: "Cambia la pregunta por otra carta. Si queréis, ese tema sale del juego." },
    category: { title: "Doña Exigente: ¿qué tema queréis?", rule: "Elegís otro tema; la dificultad sigue parecida." },
    snipe: {
      aim: "Elegid la respuesta que creéis que es",
      hit: "¡Habéis dado a la correcta! Este nivel se repite.",
      rule: "Disparad a una respuesta falsa y queda tachada. Si dais a la correcta, el nivel se repite.",
    },
  },
  cards: {
    intro: "Una hoja A4: 4 × {hint} y 2 × cada otro comodín. Imprimir al {scale} (sin «ajustar a la página»), luego recortar por las líneas.",
  },
  outlook: {
    none: "En esta partida pueden salir preguntas que ya habéis visto.",
  },
  picker: {
    title: "Escribid vuestro nombre",
  },
  screen: {
    player: {
      firstLabel: "Escribid vuestro nombre",
    },
    join: {
      title: "¿Quiénes jugáis?",
      padJoin: "Pulsad para uniros",
      keyboardMouse: "Teclado y ratón",
      keyBody: "Elegid una tecla libre, con clic o pulsándola: con esa tecla reclamáis la pregunta.",
    },
    level: {
      again: "¡Otra vez! Habéis dado a la correcta.",
    },
    select: {
      title: "Elegid una pregunta",
    },
    timed: {
      ready: "¡Preparaos!",
      wrong: "{name} ha fallado",
      timeUp: "Se ha acabado el tiempo",
      ranOut: "A {name} se le ha acabado el tiempo",
    },
    victory: {
      title: "¡Habéis ganado!",
      top: "¡{name} ha llegado a la cima!",
      team: "¡{names} han llegado a la cima!",
    },
    question: {
      prompt: "Elegid una respuesta",
      sendFailed: "No se ha podido enviar la respuesta: {error}",
    },
  },
  copy: {
    milestone: {
      1: [
        "¡Preparaos para la primera pregunta!",
        "¿Tenéis algo para picar a mano?",
        "¡Última pasada por la cocina antes de empezar!",
        "¿Todos cómodos en el sofá? ¡Empezamos!",
        "Móviles a un lado: ¡empieza la torre!",
        "Respirad hondo: ¡el primer bloque va de camino!",
        "¿Alguien quiere ir al baño? ¡Es ahora o nunca!",
      ],
      6: ["¡Ya vais por la mitad!", "¡Mitad de la torre!"],
      12: ["¡Última pregunta! La corona os espera.", "¡Una más y sois leyenda!"],
    },
    consolation: {
      3: [
        "¡Habéis llegado al nivel {n}! Toda torre empieza con un primer bloque.",
        "Nivel {n}: el calentamiento ya está. ¡La próxima va más alto!",
        "¡Uy! Nivel {n}. Hasta los mejores tropiezan al principio.",
      ],
      6: [
        "¡Habéis llegado al nivel {n}! La torre ya se veía desde la ventana.",
        "Nivel {n}: ¡nada mal! Ya ibais por la mitad del camino.",
        "¡Nivel {n}! Eso ya es para sacar pecho.",
      ],
      9: [
        "¡Nivel {n}! Eso es más alto que la mayoría de las torres.",
        "¡Qué pasada! Habéis llegado al nivel {n}.",
        "Nivel {n}: desde ahí arriba ya se veían las nubes.",
      ],
      12: [
        "¡Nivel {n}! Os habéis quedado a un pelo de la corona.",
        "¡Por los pelos! El nivel {n} es casi la cima.",
        "Nivel {n}: ¡la corona ya os estaba esperando!",
      ],
    },
  },
  save: {
    corrupt: "El archivo de la partida guardada está dañado. Se ha guardado como copia de seguridad en {path} y empieza una partida nueva.",
    newer: "El archivo de la partida guardada es de una versión más nueva del juego. Se ha guardado como copia de seguridad en {path} y empieza una partida nueva.",
  },
  error: {
    save_locked: "No se ha podido guardar. Se intenta de nuevo con la próxima jugada.",
    bad_save: "No se ha podido guardar la partida. El juego sigue.",
    category_same: "ya estáis en ese tema",
    snipe_no_repeat: "si dais a la correcta, no quedan preguntas para repetir el nivel",
    claim_taken: "otro jugador ya ha reclamado esta pregunta",
    not_your_claim: "esta pregunta la ha reclamado otro jugador",
    not_expired: "todavía no se ha acabado el tiempo",
    server_error: "algo ha fallado en el juego",
    joker_spent: {
      hint: "ya no os quedan Soplos",
      skip: "ya no os queda ningún Paso y fuera",
      easier: "ya no os quedan Hadas madrinas",
      category: "ya no os queda ninguna Doña Exigente",
      snipe: "ya no os quedan Tiros mágicos",
    },
  },
  career: {
    grade: { middle: "ESO" },
    diploma: {
      middle: { name: "Graduado en ESO", desc: "Aprobar secundaria (ESO) en las 7 asignaturas." },
    },
  },
} satisfies Override;
