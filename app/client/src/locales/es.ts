// The Spanish catalog (plans/15a-ui-translation.md, LUI-1, D-70): neutral Latin American (es-419, D-78).
// Players are addressed as «ustedes» (D-6). Leaves: a string, a plural map ({ one, other, … }) or a
// string[] of variants. `error` holds the engine's refusals by code (plan 22).


const es = {
  app: {
    title: "Trivia",
  },
  action: {
    back: "Atrás",
    cancel: "Cancelar",
    next: "Seguir",
    home: "Volver al inicio",
  },
  /** The pool can't fill a game (GF-5). */
  supply: {
    short: "No hay suficientes preguntas para una partida completa ({n} disponibles):",
    level: "Nivel {level} (dificultad {lo}–{hi}): faltan {missing}",
    levelSeat: "{name}: nivel {level} (dificultad {lo}–{hi}): faltan {missing}",
  },
  standings: {
    team: "Equipo",
  },
  hud: {
    level: "Nivel {n}",
    difficulty: "Dificultad {n}",
    points: { one: "{n} punto", other: "{n} puntos" },
  },
  /** Flag for review (GM-5, decision 60): its dialog and «Preguntas marcadas»; `key` is the shortcut (case-insensitive). */
  flag: {
    key: "M",
    on: "Marcada para revisar ({key})",
    off: "Marcar para revisar ({key})",
    title: "¿Marcar esta pregunta?",
    titleOn: "Pregunta marcada",
    body: "Queda anotada para revisarla; la pregunta sigue.",
    notePlaceholder: "Nota opcional: ¿qué tiene de malo?",
    pickerTitle: "Escriban una nota",
    confirm: "Marcar",
    save: "Guardar nota",
    unflag: "Quitar marca",
    unflagKey: "Q",
    list: "Preguntas marcadas",
    empty: "Todavía no hay preguntas marcadas.",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "No se pudo copiar: seleccionen el texto y cópienlo.",
    copyAll: "Copiar todo",
    copyAllKey: "C",
    send: "Enviar",
    sendAll: "Enviar todas",
    sendAllKey: "E",
    sending: "Enviando…",
    sent: "Enviada {date}",
    sendOffline: "Sin conexión: no se pudo enviar.",
    sendTomorrow: "Demasiados envíos: prueben mañana.",
    sendClosed: "Los reportes están cerrados por ahora.",
    sendFailed: "No se pudo enviar.",
    sendTitle: "¿Enviar el reporte?",
    privacy1: "Se envían la pregunta tal como se vio, la nota, el idioma y la versión del juego, con un ticket de Steam de un solo uso.",
    privacy2: "No se guarda la cuenta de Steam ni la IP; se borra al descargarse, a más tardar en 90 días.",
    question: "Pregunta",
    answer: "Respuesta",
    player: "Jugador",
    note: "Nota",
    level: "nivel {n}",
    /** The answer of the question still on screen stays hidden. */
    hidden: "(en juego)",
  },
  a11y: {
    menu: "Menú (Esc)",
  },
  /** The admin overlay (Esc). */
  overlay: {
    title: "Pausa",
    continue: "Continuar",
    skip: "Saltar pregunta",
    skipAll: "Bloquear pregunta",
    undo: "Deshacer última respuesta",
    fullscreen: "Pantalla completa",
    windowed: "Modo ventana",
    restart: "Volver al menú principal",
    quit: "Salir del juego",
    confirm: "¿Seguro? Presiona otra vez",
    sound: "Sonido",
    music: "Música",
    soundtrack: "Banda sonora",
    effects: "Efectos",
    media: "Audio y video de las preguntas",
    muted: "Sonido: apagado",
    unmuted: "Sonido: encendido",
    /** Opt-in telemetry (plan 108); only with a valid Steam user. */
    telemetryOn: "Datos anónimos: activados",
    telemetryOff: "Datos anónimos: desactivados",
    telemetryInfo: "Al cerrar: respuestas, niveles y comodines; sin nombres ni cuenta de Steam.",
    budget: "Comodines de esta partida",
    less: "menos",
    more: "más",
    /** Followed by the ←/→ keys. */
    keys: "Cambiar valor o columna:",
    /** Without the budget editor (outside gamemaster mode). */
    keysVolume: "Volumen:",
    /** What the overlay acts on, shown with its id. */
    question: "pregunta",
    lastQuestion: "última pregunta",
    stats: "Estadísticas:",
    statsCategories: "categorías",
    statsDifficulty: "dificultad",
    /** The gamemaster cheats, apart from the general part (MD-12, D-88). */
    cheats: "Trucos del anfitrión",
    /** Rows that code mods add (plan 117). */
    mods: "Mods",
    /** «Cambiar pregunta»: ‹ › toggles whether the old one counts as seen. */
    replace: "Cambiar pregunta",
    seen: "vista",
    unseen: "no vista",
    /** «Saltar a nivel»: ‹ › picks the level. */
    level: "Saltar a nivel",
    settings: "Ajustes de la partida",
    /** Dev mode only (plan 85): a question by id replaces the one on screen. */
    goTo: "Ir a pregunta…",
    goToBody: "Id de la pregunta (q-0007 o 7); sustituye a la que está en pantalla, en este nivel.",
    goToOpen: "Abrir",
    settingsNote: "Cartas nuevas en la mesa; el nivel y lo jugado se quedan.",
    apply: "Aplicar",
    /** Joker uses so far; the row's number is the uses left. */
    used: "{n} usados",
  },
  /** Soundtrack names in the overlay, by mood (plan 182). */
  soundtrack: {
    "lofi-tranquilo": "Lofi tranquilo",
    "acustica-calida": "Acústica cálida",
    "jazz-de-concurso": "Jazz de concurso",
  },
  /** First-start language picker and the Start screen's language button (plan 126); language names are endonyms in lib/i18n.ts. */
  language: {
    /** First-start screen (fresh save): heading and confirm prompt. */
    choose: "Elige el idioma",
    confirm: "Aceptar",
  },
  /** First-start telemetry question (plan 108; PRIVACY.md has the long version). */
  consent: {
    title: "¿Nos ayudas a mejorar el juego?",
    body: "Si aceptas, al cerrarse el juego envía datos anónimos de las partidas: qué preguntas se respondieron, si bien o mal, nivel, dificultad y comodines.",
    noNames: "Sin nombres, sin cuenta de Steam, sin dirección IP.",
    change: "Lo puedes cambiar en el menú.",
    no: "No",
    yes: "Sí, enviar datos",
  },
  /** The Credits screen (PUB-5, plan 47); its data is credits.json from the build. */
  credits: {
    open: "Créditos",
    title: "Créditos",
    /** Header line (plan 91): game version, pool export hash. */
    version: "Versión {version}",
    pool: "preguntas {pool}",
    loading: "Cargando…",
    failed: "No se pudieron cargar los créditos.",
    scroll: "Desplazar",
    jump: "Sección",
    game: "Juego",
    media: "Imágenes, audio y video de las preguntas",
    sounds: "Sonidos",
    /** Victory march (task 745). */
    elgar: "Marcha de la victoria: Pompa y circunstancia n.º 1, compuesta por Edward Elgar († 1934, dominio público); grabación de la Banda de la Infantería de Marina de los Estados Unidos, obra del gobierno de EE. UU. (dominio público).",
    horizon: "Imágenes de la pantalla de inicio",
    fonts: "Fuentes",
    glyphs: "Botones del control",
    glyphsText: "Originales, dibujados para el juego",
    achievements: "Íconos de logros de Steam",
    libraries: "Bibliotecas",
    unknownAuthor: "Autor desconocido",
    image: "Imagen",
    audio: "Audio",
    video: "Video",
    background: "Fondo",
    /** A mod bundle's media section (decision 129). */
    playerMade: "Hecho por jugadores · {mod}",
  },
  /** The Mods screen (plan 118); codes from the shell (plan 112, 114) and lib/mods.ts (plan 117). */
  mods: {
    open: "Mods",
    openKey: "O",
    title: "Mods",
    /** Start screen, while the notice isn't accepted. */
    held: { one: "1 mod encontrado, apagado hasta que lo permitan", other: "{n} mods encontrados, apagados hasta que los permitan" },
    loading: "Cargando…",
    order: "El de arriba gana cuando dos cambian el mismo archivo.",
    move: "Mover",
    up: "Subir",
    down: "Bajar",
    turnOn: "Encender",
    turnOff: "Apagar",
    refresh: "Actualizar",
    refreshKey: "A",
    allOff: "Apagar todos",
    allOffKey: "T",
    restart: "Reiniciar para aplicar",
    local: "Carpeta local",
    workshop: "Workshop de Steam · {id}",
    allLanguages: "Todos los idiomas",
    folder: "Carpeta: {dir}",
    crashed: "El último inicio con mods no terminó. Se inició sin mods. Activos entonces: {mods}.",
    crashedUnknown: "El último inicio con mods no terminó. Se inició sin mods.",
    flag: "Iniciado sin mods (--no-mods).",
    noUser: "Los mods necesitan Steam con un usuario conectado. Se pueden encender y apagar igual.",
    empty: "No hay mods. Suscríbanse a mods en el Workshop de Steam o pongan carpetas de mods en la carpeta local de mods; la guía de modding explica dónde.",
    failed: "No se pudo guardar la lista de mods.",
    kind: {
      bundle: "Preguntas",
      theme: "Tema visual",
      code: "Código",
      conversion: "Conversión total",
    },
    state: {
      loaded: "Cargado",
      off: "Apagado",
      onNext: "Se enciende al reiniciar",
      offNext: "Se apaga al reiniciar",
      invalid: "No válido: {reason}",
      downloading: "Descargando en Steam",
      disabled: "Desactivado en Steam",
      no_user: "Necesita un usuario de Steam",
    },
    error: {
      not_a_folder: "no es una carpeta",
      no_manifest: "falta mod.json",
      bad_json: "mod.json no se puede leer",
      bad_field: "campo «{field}» incorrecto en mod.json",
      entry_missing: "falta el script de entrada",
      duplicate_id: "otro mod tiene el mismo id",
    },
    warning: {
      game_version: "Hecho para la versión {version}",
      needs_update: "Actualización pendiente en Steam",
      workshop_id_mismatch: "mod.json nombra otro ítem del Workshop",
      unknown_key: "mod.json tiene un campo desconocido",
      unknown_language: "mod.json nombra un idioma desconocido",
      bundle_json: "data/bundles.json no se puede leer",
      bundle_row: "Un paquete de data/bundles.json se ignora",
      load_failed: "El script no cargó",
      setup_failed: "Falló al iniciar",
      timeout: "Tardó demasiado en iniciar",
      hook_failed: "Un cambio del mod falló",
    },
    /** Per mod bundle, from lib/data.ts modIssues(); {bundle}: its name. */
    issue: {
      bad_question: { one: "{bundle}: 1 pregunta omitida", other: "{bundle}: {n} preguntas omitidas" },
      bad_media: { one: "{bundle}: 1 archivo multimedia omitido", other: "{bundle}: {n} archivos multimedia omitidos" },
      bad_categories: "{bundle}: categories.json no se puede leer",
      no_pool: "{bundle}: no hay preguntas para este idioma",
      bundle_language: { one: "{bundle}: 1 idioma sin preguntas se ignora", other: "{bundle}: {n} idiomas sin preguntas se ignoran" },
    },
    /** One-time notice before the first mod runs. */
    notice: {
      title: "¿Permitir mods?",
      body: "Los mods los hacen otros jugadores y corren código con el mismo acceso que el juego: partida guardada, logros y funciones de Steam. Enciendan solo mods de confianza.",
      crash: "Si un inicio con mods falla, el siguiente arranca sin mods.",
      allow: "Permitir mods",
    },
  },
  /** `key`: the keyboard shortcut (case-insensitive). */
  joker: {
    /** `rule`: the one line on the printed card (JK-11). */
    hint: { name: "Soplo", key: "S", rule: "Muestra una pista de la pregunta. Hasta tres por pregunta." },
    skip: { name: "Paso y fuera", key: "P", pass: "Solo paso", stamp: "ELIMINADO", purge: "Quitar todas las preguntas del tema «{name}»",
      rule: "Cambia la pregunta por otra carta. Si quieren, ese tema sale del juego.",
    },
    easier: { name: "Hada madrina", key: "H", dial: "Dificultad", rule: "Cambia la pregunta por una más fácil del mismo tema." },
    category: { name: "Doña Exigente", key: "E", title: "Doña Exigente: ¿qué tema quieren?",
      rule: "Ustedes eligen otro tema; la dificultad sigue parecida.",
    },
    snipe: {
      name: "Tiro mágico",
      key: "T",
      /** Aim hint: «{aim} <b>{false}</b> · Enter {shoot}». */
      aim: "Elijan la respuesta que creen que es",
      false: "falsa",
      shoot: "dispara",
      hit: "¡Le dieron a la correcta! Este nivel se repite.",
      rule: "Disparen a una respuesta falsa y queda tachada. Si le dan a la correcta, el nivel se repite.",
    },
    /** The armed token's bubble. */
    arm: "¿Usar {name}?",
    aria: "{name} ({key})",
  },
  /** The printable joker cards (`/comodines`, JK-11); `{scale}` is «100 %» in bold. */
  cards: {
    title: "Comodines para imprimir",
    intro: "Una hoja carta: 4 × {hint} y 2 × cada otro comodín. Imprimir al {scale} (sin «ajustar a la página»), luego recortar por las líneas.",
    print: "Imprimir",
  },
  bundles: {
    /** A tile's question count (decision 730, 267): shipped bundles 6000+ / 2000+, a mod bundle's rounded-down count. */
    count: { one: "1 pregunta", other: "{n} preguntas" },
    countPlus: "{n}+ preguntas",
    /** The base tile's name in a demo build (decision 341). */
    demoName: "Paquete de demostración",
    /** Start disabled: the chosen bundles have no question for the game (plan 151). */
    noQuestions: "Ningún paquete elegido tiene preguntas para esta partida",
    /** The Bundles screen (plan 151): «¿Qué preguntas juega <name>?» with the name highlighted. */
    titleOpen: "¿Qué preguntas juega ",
    titleClose: "?",
    titleMany: "¿Qué preguntas juegan?",
    /** A mod's bundle (decision 128); `mod`: the mod's name. */
    playerMade: "Hecho por jugadores · {mod}",
  },
  /** The Choice screen (plan 29): the age group and the like before a game. */
  choice: {
    /** «¿Cómo juega <name>?» with the name highlighted. */
    titleOpen: "¿Cómo juega ",
    titleClose: "?",
    /** Title in the multiplayer modes: no single name. */
    titleMany: "¿Cómo juegan?",
    /** The Endless switch (task 2455). */
    endless: "Sin fin",
    endlessKey: "S",
    groups: "Dificultad",
    /** Timed mode: the clocks, normal = double hectic. */
    pace: "Ritmo",
    paceNormal: "Tranquilo",
    paceHectic: "Frenético",
    paceNormalAbout: "El doble de tiempo para responder",
    paceHecticAbout: "El reloj aprieta",
    paceNormalKey: "T",
    paceHecticKey: "F",
    groupAbout: { kids: "Empezando con las trivias", young_teens: "Disfrutando del reto", young_adults: "Al límite de tus fuerzas", adults: "Te gusta sufrir" },
    on: "activado",
    off: "desactivado",
    start: "¡A jugar!",
    /** The running game's choice in the overlay, two rows. */
    lineGroup: "Dificultad: {group}",
    lineBundles: "Paquetes de preguntas: {bundles}",
    /** A custom difficulty in place of the group (D-88). */
    difficulty: "Dificultad {start}–{end}",
  },
  /** The Mode screens (MD-7, task 1463): «Solo o en grupo» or «Multijugador», then the mode; names English first in code, Spanish per 15a. */
  rules: {
    title: "Reglas",
    open: "Reglas",
    titleOf: "{name}: {rules}",
    endlessSuffix: "{name} ({endless})",
    jokerSep: ": ",
    gotIt: "Entendido",
    name: { solo: "Modo de juego estándar", endless: "Modo sin fin" },
    jokersTitle: "Comodines",
    endless: {
      goal: "Sin niveles y sin final: jueguen todo el tiempo que quieran.",
      climb: "Las respuestas correctas suben la dificultad, más rápido en racha; las incorrectas la bajan.",
      points: "Puntos como en la carrera: correcta = dificultad², incorrecta = −1.",
      end: "Salgan desde el menú (Esc) para ver sus puntos.",
      jokers: "Para toda la partida:",
    },
    endlessCoop: {
      goal: "Sin niveles ni final: el equipo sigue jugando, por turnos.",
      climb: "Dificultad del equipo: las correctas suben, más rápido en racha; las incorrectas bajan.",
      points: "Un solo puntaje del equipo: correcta = dificultad², incorrecta = −1.",
      end: "Nadie queda fuera. Salgan desde el menú (Esc) para ver el resultado.",
      jokers: "El equipo los comparte:",
    },
    endlessCompetitive: {
      goal: "Sin niveles ni final: todos siguen jugando por turnos, nadie queda fuera.",
      climb: "Por jugador: las correctas suben, más rápido en racha; las incorrectas bajan.",
      points: "Puntos propios: correcta = dificultad², incorrecta = −1.",
      ranks: "Las preguntas usan la dificultad promedio de todos. El puesto sigue los puntos; los empates comparten puesto.",
      end: "Salgan desde el menú (Esc): la clasificación queda final.",
      jokers: "Cada jugador tiene los suyos:",
    },
    endlessTimed: {
      claim: "Compitan con los demás: quien presione su botón primero se queda con la pregunta.",
      points: "Quien se queda con la pregunta tiene {claim} segundos para responder. Correcta = dificultad², incorrecta = −1.",
      time: "Quedarse sin tiempo después de reclamarla cuenta como incorrecta: −1.",
      unclaimed: "¿Nadie la reclama? Termina a los {question} segundos, con una pista cada {hint}.",
      chill: "En el ritmo Tranquilo, todos los tiempos se duplican.",
      climb: "Una dificultad compartida: las correctas la suben; las incorrectas o sin reclamar la bajan.",
      count: "Cada ronda tiene tantas preguntas como jugadores que siguen en juego.",
      hearts: "Todos empiezan con {lives} corazones. Quien no acierta en una ronda pierde uno.",
      out: "Sin corazones, el jugador queda fuera pero conserva sus puntos.",
      end: "Gana el último jugador en pie. Si los últimos quedan fuera a la vez, nadie gana.",
    },
    solo: {
      goal: "Suban {levels} niveles, solos o como un solo equipo.",
      play: "En cada nivel se elige una de {cards} cartas de pregunta.",
      lose: "Una respuesta incorrecta termina la partida.",
      win: "Respondan bien en el nivel {levels} para ganar la partida.",
      jokers: "Para toda la partida:",
    },
    gamemaster: {
      goal: "Una persona, el anfitrión, maneja la partida mientras los demás intentan subir todos los niveles.",
      play: "Cada sesión en el modo anfitrión se personaliza.",
      levels: "Niveles y cartas: se elige cuántos niveles tiene la partida y cuántas cartas de pregunta ofrece cada nivel.",
      difficulty: "Dificultad: un rango de fácil a difícil, para toda la partida o nivel por nivel.",
      media: "Las preguntas de video y audio se pueden activar o apagar.",
      jokers: "Comodines: un ajuste (estándar o ilimitado) o su propia cantidad de cada comodín.",
      answers: "Avance: tras una respuesta, el juego espera a que se envíe o sigue de inmediato.",
      end: "Durante la partida, el anfitrión mantiene el control y puede cambiar y deshacer preguntas.",
    },
    rrCoop: {
      goal: "Todos juegan juntos como un solo equipo e intentan superar los {levels} niveles.",
      play: "Los jugadores se turnan en el orden en que entraron, una pregunta cada uno. Todos pueden opinar, pero solo quien tiene el turno elige y confirma la respuesta.",
      lose: "Una respuesta incorrecta termina la partida para todos.",
      win: "Una respuesta correcta en el nivel {levels} gana para todos.",
      jokers: "El equipo los comparte:",
    },
    rrCompetitive: {
      goal: "Una carrera al nivel {levels}: cada jugador sube su propia escalera.",
      play: "Los jugadores se turnan en el orden en que entraron, una pregunta cada uno. Cada jugador tiene su propio nivel y sus propias cartas de pregunta.",
      lose: "Una respuesta incorrecta saca solo a ese jugador; los demás siguen.",
      win: "Gana el primero en responder bien en el nivel {levels}, y también el último jugador que quede.",
      jokers: "Cada jugador tiene los suyos:",
    },
    timed: {
      claim: "Compitan con los demás: quien presione su botón primero se queda con la pregunta y tiene {claim} segundos para responder.",
      lose: "Una respuesta incorrecta, o quedarse sin tiempo tras reclamarla, y el jugador queda fuera.",
      rounds: "La ronda 1 tiene preguntas del nivel 1, la ronda 2 del nivel 2, y así sucesivamente.",
      count: "Cada ronda tiene tantas preguntas como jugadores que siguen en juego.",
      hearts: "Un jugador que no dio ninguna respuesta correcta en una ronda pierde un corazón. Todos empiezan con {lives} corazones.",
      out: "Un jugador que perdió todos sus corazones queda fuera.",
      unclaimed: "¿Nadie reclama una pregunta? Termina a los {question} segundos, con una pista nueva cada {hint} segundos. En el ritmo Tranquilo, todos los tiempos se duplican.",
      win: "La ronda {levels} es muerte súbita: la primera respuesta correcta gana, y la pregunta se repite si nadie acierta.",
    },
  },
  mode: {
    kindTitle: "¿Quién juega?",
    howTitle: "¿Cómo se juega?",
    howCoop: "Cooperativo",
    howCompetitive: "Competitivo",
    howTurns: "Por turnos",
    howSimultaneous: "A la vez",
    goalTitle: "¿Cuál es el objetivo?",
    goalStandardAbout: "Llegar a la cima en 12 preguntas",
    title: "Modo de juego",
    soloKind: "Un equipo, o un anfitrión que lo maneja todo",
    multi: "Multijugador",
    /** The tag on the three multiplayer mode buttons. */
    local: "Multijugador local",
    multiAbout: "Cada jugador con su mando o su teclado",
    multiKey: "J",
    standard: "12 preguntas hasta la cima",
    gamemaster: "Modo anfitrión",
    gamemasterAbout: "El anfitrión lo maneja todo",
    gamemasterKey: "A",
    solo: "Solo o en grupo",
    soloAbout: "Sin trucos, comodines estándar",
    soloKey: "G",
    endless: "Sin fin",
    endlessAbout: "Sin nivel final: las preguntas se vuelven más difíciles si te va bien",
    endlessKey: "S",
    rrCoop: "Cooperativo: por turnos",
    rrCoopAbout: "Superan el juego juntos, por turnos",
    rrCoopKey: "U",
    rrCompetitive: "Competitivo: por turnos",
    rrCompetitiveAbout: "Cada jugador lucha por su cuenta",
    rrCompetitiveKey: "T",
    timed: "Competitivo: a la vez",
    timedAbout: "Quien responde primero se lleva la pregunta",
    timedKey: "V",
  },
  /** «Personalizar partida» in «Solo o en grupo» (MD-7): the joker counts. */
  customize: {
    open: "Personalizar partida",
    openKey: "P",
    title: "Personalizar partida",
    body: "Una partida personalizada no gana logros de Steam.",
    standard: "Comodines estándar",
    custom: "Comodines personalizados",
    done: "Listo",
  },
  /** The configure game screen (MD-11, D-88): gamemaster mode's fields on the Choice screen. */
  configure: {
    game: "Partida",
    difficulty: "Dificultad",
    /** The difficulty row's value after the age groups: start and end set by hand. */
    custom: "A medida",
    start: "Desde",
    end: "Hasta",
    levels: "Niveles",
    cards: "Cartas por nivel",
    /** 0 cards: the question shows at once. */
    noCards: "pregunta directa",
    video: "Preguntas con video",
    videoKey: "V",
    audio: "Preguntas con audio",
    audioKey: "A",
    /** Switch (D-105): off = the padlock reveals the correct answer, every question advances one level. */
    answers: "Avanzar a la siguiente pregunta",
    answersOn: "Requiere enviar una respuesta (predeterminado)",
    answersOff: "No requiere enviar una respuesta",
    jokers: "Comodines",
    /** The jokers preset row (decision 99): picking one fills the counts; edited counts show `custom`. */
    preset: "Conjunto",
    presets: { standard: "Estándar", unlimited: "Sin límite", custom: "Personalizado" },
  },
  /** The supply notice before level 1 (plan 65, decision 31): informational, «¡A jugar!» stays. */
  outlook: {
    title: "Antes de empezar",
    /** {ranges}: difficulty ranges, «7» or «13–15», joined with ", ". */
    tight: "Casi no quedan preguntas nuevas de dificultad {ranges}; después se repetirán algunas.",
    none: "En esta partida pueden salir preguntas que ya vieron.",
    bundle: "Con el paquete {bundle} activado habría más.",
    /** {list}: subcategory names joined with ", ". */
    exhausted: { one: "A este paquete le quedan pocas preguntas: {list}", other: "A estos paquetes les quedan pocas preguntas: {list}" },
  },
  /** The letter picker: a new name with a pad only (plan 46). */
  /** A seat's controller is gone (decision 289). */
  seat: {
    lostTitle: "Mando de {name} desconectado",
    lostBody: "Reconéctenlo o usen otro mando libre.",
    take: "Tomar su lugar",
    /** The Level screen's turn line (decision 279), above the turn player's name tag. */
    turn: "Turno de",
    /** Over a seat's own jokers (rr-competitive), above its tag. */
    jokers: "Comodines",
    /** Over the shared jokers in the team round-robin mode. */
    team: "Del equipo",
    /** The end of a list of names cut short («Ana, Luis y 2 más»). */
    more: { one: "1 más", other: "{n} más" },
  },
  picker: {
    /** The keys, in order; `marks`: extra keys for a note. */
    letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZÑÁÉÍÓÚÜ-",
    marks: "0123456789.,?¿!¡",
    title: "Escriban su nombre",
    write: "Escribir",
    space: "Espacio",
    erase: "Borrar",
    done: "Listo",
  },
  screen: {
    loading: "Cargando…",
    noData: "Esta pantalla no tiene datos.",
    start: {
      /** The wordmark «¡Trivia!»; the marks bob on their own. */
      open: "¡",
      name: "Trivia",
      close: "!",
      subtitle: { one: "1 pregunta para llegar a la cima", other: "{n} preguntas seguidas para llegar a la cima" },
      /** Demo build only: a quiet line under the subtitle. */
      demo: "Versión de demostración gratuita",
      resume: "Continuar, nivel {level}",
      resumePlayer: "Continuar: {name}, nivel {level}",
      /** A multiplayer session: the mode's name and the names as chips below. */
      resumeSession: "Continuar, nivel {level}",
      resumeTimed: "Continuar, ronda {level}",
      new: "Nueva partida",
      /** Shortcut for `new` (case-insensitive). */
      newKey: "N",
      /** Language button top right (plan 126): aria label; the button shows the endonym. */
      language: "Idioma: {name}",
      /** Shortcut for `language` (case-insensitive). */
      languageKey: "I",
      play: "¡Jugar!",
    },
    player: {
      title: "¿Quién juega?",
      /** «¡Hola, <name>!» with the name highlighted. */
      helloOpen: "¡Hola, ",
      helloClose: "!",
      gamesNone: "sin partidas",
      games: { one: "1 partida", other: "{n} partidas" },
      won: { one: "1 ganada", other: "{n} ganadas" },
      gamesWon: "{games} · {won}",
      delete: "Borrar a {name}",
      newLabel: "¿Alguien nuevo?",
      firstLabel: "Escriban su nombre",
      placeholder: "Nombre",
      /** Funny generic team names; one is suggested when nobody has played yet. */
      teamNames: [
        "Los Quizsabelotodo",
        "Los Cerebritos",
        "Trivia Newton-John",
        "Los Sabios Locos",
        "Los Sabelotodo",
        "Los Listillos",
        "Los Mentes Brillantes",
        "El Señor de los Cerebros",
        "Los Cuestionables",
        "Los Verificadores",
        "Tormenta de Ideas",
        "Los Gorros Pensantes",
        "Los Cerebros Grandes",
        "Neurona Nación",
        "Capitán Obvio",
        "Googlea Quién",
        "Los Adivinadores",
        "Solo Venimos por la Botana",
        "Los Suertudos",
        "Máquinas de Respuestas",
        "Los Gatos Curiosos",
        "Búhos Anónimos",
        "Genios Disfrazados",
        "Los Pensapizzas",
        "Las Galletas Listas",
        "Los Cerebritos Nerds",
        "Ataque de Datos",
        "Los Niños Quiz",
        "Sherlock Panas",
        "Los Cerebros de Oro",
        "Cabeza en las Nubes",
        "Los Tiros Largos",
        "Los Adivinos Salvajes",
        "Los Lectores de Mente",
        "Los Preguntones",
        "Equipo Salsa Picante",
        "El Equipo Soñado",
        "Los Monos Traviesos",
        "La Pandilla de las Risas",
        "Pingüinos Sigilosos",
        "Las Llamas Bailarinas",
        "Los Panqueques Voladores",
        "Los Gansos Locos",
        "Cerebros de Plátano",
        "Las Vacas Cósmicas",
        "Tortugas Turbo",
        "Los Mapaches Escandalosos",
        "Profesor Pepinillo",
        "Los Monstruos de Cosquillas",
        "Los Cabezas de Fideo",
        "Capitán Cupcake",
        "Los Gomitas",
        "Los Peluditos",
        "Los Títeres de Calcetín",
        "Sir Quizalot",
        "Ctrl Alt Derrota",
        "Los Frijolitos Geniales",
        "Los Guerreros del Waffle",
        "Equipo Ciencia Cohete",
        "Los Pollos Locos",
        "Los Cerebros Pitufos",
        "Los Sabiondos",
        "Equipo Nacho Normal",
        "Los Magos del Queso",
        "Las Llamas Relámpago",
        "Los Nerds Ninja",
        "Los Cuates del Trueno",
        "Los Amigos del Pepinillo",
        "¡Santo Cielo!",
        "La Mafia del Malvavisco",
        "Los Wombats Alocados",
        "Los Muffins Poderosos",
        "Doctor Garabato y Compañía",
        "Los Cerebrines",
        "Los Ingeniosos",
        "Cuidado con el Escalón",
        "Los Búhos Parlanchines",
        "Los Atacasnacks",
        "Genios con Brillantina",
        "Los Piratas del Rompecabezas",
        "Los Perezosos Listos",
        "Cerebros de Burbuja",
        "Los Tréboles de la Suerte",
        "Capitán Obvio y Tripulación",
        "Los Gorilas Risueños",
        "Los Dinosaurios Disco",
        "Los Perezosos Dormilones",
        "Los Quokkas Raros",
        "Los Cabezones Épicos",
        "Equipo Abracadabra",
        "Los Patos Atrevidos",
        "Los Titanes Diminutos",
        "Las Cobras Tiernas",
        "Las Cebras Chifladas",
        "Las Bananas Brillantes",
        "Super Quiz Bros",
        "Los Erizos Felices",
        "Los Sombrereros Locos",
        "Equipo Maravilla",
        "Los Chuchulucos",
      ],
      submit: "¡A jugar!",
      /** «¿Borrar a <name>?» with the name highlighted. */
      confirmOpen: "¿Borrar a ",
      confirmClose: "?",
      loseNone: "sus datos",
      lose: { one: "su partida", other: "sus {n} partidas" },
      confirmBody: "Se borran el nombre y {lose}. Las preguntas que ya vio siguen contando como vistas. No se puede deshacer.",
      confirmBadges: "Se borran también sus insignias de la carrera.",
      badges: "Insignias de {name}",
      /** The badges button under the names, for the selected one (task 2119). */
      showBadges: "Ver insignias y premios",
      badgesKey: "I",
      confirm: "Sí, borrar",
    },
    /** Local multiplayer seats (plan 162): who plays with which device. */
    join: {
      title: "¿Quiénes juegan?",
      padJoin: "Presionen para unirse",
      keyboardJoin: "Unirse con el teclado",
      keyboardMouse: "Teclado y mouse",
      pickName: "Elegir nombre",
      nameTitle: "¿Quién es?",
      nameTaken: "«{name}» ya está jugando",
      remove: "Quitar jugador",
      /** Keyboard-only Contrarreloj: each player's claim key. */
      pickKey: "Elegir tecla",
      changeKey: "Cambiar",
      keyTitle: "Elegir tecla",
      keyBody: "Elijan una tecla libre, con clic o pulsándola: con esa tecla reclaman la pregunta.",
      padRefused: "Con dos o más jugadores en el teclado no se pueden unir mandos",
      tooFew: "Hacen falta al menos {min} jugadores",
      unnamed: "Cada jugador necesita un nombre",
      keyless: "Cada jugador necesita su tecla",
    },
    level: {
      kicker: "Nivel",
      of: "de {n}",
      endless: "Sin fin",
      again: "¡Otra vez! Le dieron a la correcta.",
    },
    select: {
      title: "Elijan una pregunta",
      empty: "No quedan preguntas para este nivel.",
      fresh: "¡Nueva!",
    },
    result: {
      correct: "¡Correcto!",
      wrong: "¡Oh no!",
      answerWas: "La respuesta correcta era",
      /** Endless (task 2455): after a wrong answer: the new difficulty, the game goes on. */
      endlessDown: "Ahora en dificultad {n}. ¡A seguir!",
      /** Answers off (D-105): after a reveal, and after the last level. */
      next: "Siguiente ronda",
      /** rr-competitive: one seat is out, the others play on. */
      out: "¡Fuera, {name}!",
      completed: "Cuestionario completado",
    },
    /** Competitive (timed) (plan 164): the round screen and the question for everyone. */
    timed: {
      /** The round screen's kicker above «3 de 12» (decision 296). */
      kicker: "Ronda",
      /** The round screen before its 3-2-1 countdown. */
      ready: "¡Prepárense!",
      round: "Ronda {n} de {of}",
      question: "Pregunta {n} de {of}",
      /** The claim control of the keyboard-and-mouse player (decision 290). */
      claim: "Reclamar",
      /** The banner while a player has the question. */
      claimed: "¡{name}!",
      correct: "¡Correcto, {name}!",
      /** Endless simultaneous: the round has no «de 12». */
      roundEndless: "Ronda {n}",
      /** Endless simultaneous: a wrong answer costs points, the player stays in. */
      wrong: "{name} falló",
      /** Nobody claimed in the 30 s. */
      timeUp: "Se acabó el tiempo",
      more: "Pulsa cualquier botón para seguir",
      ranOut: "A {name} se le acabó el tiempo",
      /** The veil while the clock is paused. */
      paused: "Pausa",
      /** Round 12: the first correct answer wins. */
      suddenDeath: "Muerte súbita",
      /** Sudden death repeated after a round without a correct answer. */
      again: "Otra ronda más: {n}",
      /** Everyone is out (decision 280). */
      nobody: "Nadie gana esta vez",
    },
    /** Endless solo, after the session ends (task 2455). */
    summary: {
      title: "Fin de la sesión",
      points: "Puntos",
      answers: "Respuestas",
      difficulty: "Dificultad final",
    },
    victory: {
      title: "¡Ganaron!",
      /** rr-competitive: the winner. */
      winner: "¡Gana {name}!",
      /** rr-competitive: won because every other player is out. */
      standing: "Último jugador en pie",
      top: "¡{name} llegó a la cima!",
      /** The team round-robin mode: every player, cut short after four. */
      team: "¡{names} llegaron a la cima!",
    },
    question: {
      topic: "Tema: {name}",
      replay: "repetir",
      /** Shortcut for `replay` (case-insensitive). */
      replayKey: "R",
      peek: "Ver imagen",
      /** Hold to show only the picture (plan 113); case-insensitive. */
      peekKey: "V",
      hint: "Soplo {n}",
      mediaMissing: "medio no disponible (¿falta `trivia-media sync`?)",
      sendFailed: "No se pudo enviar la respuesta: {error}",
      final: "Respuesta final",
      finalWaiting: "Respuesta final…",
      prompt: "Elijan una respuesta",
      /** The padlock with answers off (D-105). */
      reveal: "Mostrar respuesta",
    },
  },
  copy: {
    /** A line on the Level screen at some levels (UI-14). */
    milestone: {
      1: [
        "¡Prepárense para la primera pregunta!",
        "¿Ya tienen algo para picar a la mano?",
        "¡Última pasada por la cocina antes de empezar!",
        "¿Todos cómodos en el sofá? ¡Arrancamos!",
        "Celulares a un lado: ¡empieza la torre!",
        "Respiren hondo: ¡el primer bloque va en camino!",
        "¿Alguien quiere ir al baño? ¡Es ahora o nunca!",
      ],
      4: ["¡Cada vez más alto!", "¡La torre ya tiene forma!"],
      6: ["¡Ya van por la mitad!", "¡Mitad de la torre!"],
      8: ["¡Esto ya es un rascacielos!", "¡Desde aquí se ve todo el barrio!"],
      10: ["¡Ya se ve la cima!", "¡Solo quedan tres!"],
      12: ["¡Última pregunta! La corona los espera.", "¡Una más y son leyenda!"],
    },
    /** After a wrong answer, by the highest level of the bracket; {n} is the level. */
    consolation: {
      3: [
        "¡Llegaron al nivel {n}! Toda torre empieza con un primer bloque.",
        "Nivel {n}: el calentamiento ya está. ¡La próxima va más alto!",
        "¡Uy! Nivel {n}. Hasta los mejores se tropiezan al principio.",
      ],
      6: [
        "¡Llegaron al nivel {n}! La torre ya se veía desde la ventana.",
        "Nivel {n}: ¡nada mal! Ya iban por la mitad del camino.",
        "¡Nivel {n}! Eso ya es para sacar pecho.",
      ],
      9: [
        "¡Nivel {n}! Eso es más alto que la mayoría de las torres.",
        "¡Qué maravilla! Llegaron al nivel {n}.",
        "Nivel {n}: desde allá arriba ya se veían las nubes.",
      ],
      12: [
        "¡Nivel {n}! Estuvieron a un pelo de la corona.",
        "¡Tan cerquita! El nivel {n} es casi la cima.",
        "Nivel {n}: ¡la corona ya los estaba esperando!",
      ],
    },
  },
  /** Career badge texts per family (plan 197, plans/24-career.md); built by `lib/badge-text.ts`. {n} thresholds, {subject}, {group} difficulty name. */
  career: {
    grade: { elementary: "Primaria", middle: "Secundaria", high: "Bachillerato", college: "Universidad" },
    subject: {
      name: "{grade}: {subject}",
      desc: { elementary: "Acertar {n} preguntas de {subject} de nivel primaria o superior.", middle: "Acertar {n} preguntas de {subject} de nivel secundaria o superior.", high: "Acertar {n} preguntas de {subject} de nivel bachillerato o superior." },
    },
    diploma: {
      elementary: { name: "Primaria completa", desc: "Aprobar primaria en las 7 asignaturas." },
      middle: { name: "Secundaria completa", desc: "Aprobar secundaria en las 7 asignaturas." },
      high: { name: "Título de bachiller", desc: "Aprobar bachillerato en las 7 asignaturas." },
    },
    college: { name: "Universidad", desc: "Acertar {n} preguntas de nivel universitario." },
    year: { name: "Dificultad: {group}", desc: "Jugar {n} partidas completas en dificultad {group}." },
    score: { name: "{n} puntos", desc: "Llegar a {n} puntos." },
    /** The celebration on the badge page (plan 197). */
    new: { one: "¡Nueva insignia!", other: "¡{n} nuevas insignias!" },
    page: {
      open: "Insignias",
      title: "Carrera de {name}",
      earned: "{n} de {total} insignias",
      on: "Seguimiento de la carrera activado",
      off: "Seguimiento de la carrera desactivado",
      turnOff: "Desactivar el seguimiento de la carrera",
      turnOn: "Activar el seguimiento de la carrera",
      toggleKey: "S",
      offText: "El seguimiento de la carrera está desactivado: no se muestran insignias. Lo que se juegue sigue contando.",
      locked: "Aún sin conseguir",
      got: "Conseguida el {date}",
      subjects: "Asignaturas",
      diplomas: "Diplomas",
      years: "Años escolares",
    },
    points: "Puntos",
    rank: "Rango",
    delta: { plus: "+{n}", minus: "−{n}" },
    /** Rank 1–15 → name (plans/24-career.md "Rank"). */
    ranks: ["Principiante", "Aprendiz", "Estudiante", "Aspirante", "Promesa", "Talento", "Prodigio", "Referente", "Lumbrera", "Autoridad", "Eminencia", "Genio", "Fenómeno", "Leyenda", "Enciclopedia viviente"],
  },
  /** The save file couldn't be used (plan 55, decision 98); {path}: the backup. */
  save: {
    corrupt: "El archivo de la partida guardada está dañado. Se guardó como copia de seguridad en {path} y empieza una partida nueva.",
    newer: "El archivo de la partida guardada es de una versión más nueva del juego. Se guardó como copia de seguridad en {path} y empieza una partida nueva.",
    /** No valid Steam user (decision 111): memory-only save. */
    unsaved: "Sin Steam no se guarda el progreso.",
  },
  /** Refusals by server error code (plan 22, D-57); codes without a key show the English message. */
  error: {
    name_missing: "falta el nombre del jugador",
    name_too_long: "el nombre es demasiado largo (máximo {max} letras)",
    player_unknown: "no hay ningún jugador «{name}»",
    level_empty: "no quedan preguntas para el nivel {level} (dificultad {lo}–{hi})",
    /** {levels}: `supply_level` items joined with ", ". */
    supply_short: "no hay suficientes preguntas: {levels}",
    supply_level: "nivel {level} (dificultad {lo}–{hi}): faltan {missing}",
    purge_short: "sin este tema no alcanzan las preguntas",
    refill_empty: "no hay otra pregunta para este nivel",
    hints_used_up: "no quedan pistas",
    easier_none: "no hay preguntas más fáciles de este tema",
    category_unknown: "ese tema no existe",
    category_same: "ya están en ese tema",
    category_empty: "no hay preguntas de ese tema para este nivel",
    category_none: "no hay preguntas de otros temas para este nivel",
    snipe_last: "solo queda una respuesta",
    snipe_invalid: "no se puede apuntar a esa respuesta",
    snipe_no_repeat: "si le dan a la correcta, no quedan preguntas para repetir el nivel",
    joker_not_question: "los comodines solo se juegan en una pregunta",
    /** By joker id. */
    joker_spent: {
      hint: "ya no les quedan Soplos",
      skip: "ya no les queda ningún Paso y fuera",
      easier: "ya no les quedan Hadas madrinas",
      category: "ya no les queda ninguna Doña Exigente",
      snipe: "ya no les quedan Tiros mágicos",
    },
    age_group_unknown: "grupo de edad desconocido: '{group}'",
    bundle_unknown: "paquete desconocido: '{bundle}'",
    bundles_not_list: "los paquetes deben ser una lista",
    bundles_many_base: "como máximo un paquete base por partida",
    bundle_not_offered: "el paquete '{bundle}' no está disponible en este idioma",
    no_questions: "no hay preguntas para esta elección: elige algún paquete con preguntas",
    difficulty_invalid: "dificultad a medida: de 1 a 15, el final no menor que el inicio",
    levels_invalid: "número de niveles: de {min} a {max}",
    pace_invalid: "ritmo: normal o frenético",
    cards_invalid: "cartas por nivel: de {min} a {max}",
    switch_invalid: "valor no válido para {field}",
    endless_invalid: "el interruptor «sin fin» es solo para el modo anfitrión",
    mode_unknown: "modo desconocido: '{mode}'",
    mode_not_built: "ese modo todavía no se puede jugar",
    mode_single: "ese modo es para un solo jugador",
    seat_missing: "no se sabe qué jugador es",
    seat_unknown: "ese jugador no está en la partida",
    seat_out: "ese jugador ya está fuera de la partida",
    not_your_turn: "no es tu turno",
    player_twice: "«{name}» solo puede jugar una vez",
    players_too_few: "hacen falta al menos {min} jugadores",
    gamemaster_only: "en este modo no se puede",
    replace_empty: "no hay otra pregunta para este nivel",
    question_unknown: "no hay ninguna pregunta «{id}» cargada (otro idioma o paquete no instalado)",
    level_invalid: "nivel: de {min} a {max}",
    answers_on: "aquí hay que elegir una respuesta",
    answers_off: "sin elegir respuesta: el candado muestra la correcta",
    snipe_answers_off: "sin elegir respuesta no hay a qué apuntar",
    cheat_not_select: "solo se puede con las cartas en la mesa",
    save_locked: "No se pudo guardar. Se intenta de nuevo con la próxima jugada.",
    bad_save: "No se pudo guardar la partida. El juego sigue.",
    no_game: "no hay ninguna partida en curso",
    no_question: "no hay ninguna pregunta en la mesa",
    no_cards: "no hay cartas en la mesa",
    skip_not_question: "solo se puede pasar con una pregunta en pantalla",
    nothing_to_undo: "no hay nada que deshacer",
    timed_no_jokers: "en este modo no hay comodines",
    timed_only: "no es posible en este modo",
    claim_taken: "otro jugador ya reclamó esta pregunta",
    claim_first: "primero hay que reclamar la pregunta",
    not_your_claim: "esta pregunta la reclamó otro jugador",
    not_shown: "la pregunta aún no se muestra",
    not_expired: "todavía no se acabó el tiempo",
    paused: "la partida está en pausa",
    already_paused: "la partida ya está en pausa",
    not_paused: "la partida no está en pausa",
    server_error: "algo falló en el juego",
  },
} as const;

export type Plural = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

type Widen<T> = T extends string
  ? string
  : T extends readonly string[]
    ? readonly string[]
    : T extends { other: string }
      ? Plural
      : { [K in keyof T]: Widen<T[K]> };

/** Shape every catalog has; wording and variant counts may differ. */
export type Catalog = Widen<typeof es>;

type Partial_<T> = T extends string | readonly string[] | Plural ? T : { [K in keyof T]?: Partial_<T[K]> };
/** A regional override (`es-ES`): only the differing leaves; plural maps and variant arrays whole. */
export type Override = Partial_<Catalog>;

type Paths<T, Leaf> = {
  [K in keyof T & (string | number)]: T[K] extends Leaf
    ? `${K}`
    : T[K] extends string | readonly string[] | { other: string }
      ? never
      : `${K}.${Paths<T[K], Leaf>}`;
}[keyof T & (string | number)];

/** Keys `t()` reads: strings and plural maps. */
export type TextKey = Paths<Catalog, string | Plural>;
/** Keys `variants()` reads. */
export type VariantsKey = Paths<Catalog, readonly string[]>;

export default es satisfies Catalog;
