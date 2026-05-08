import { serverConfig } from "@/lib/constants";

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Noticias", href: "/noticias" },
  { label: "Tienda", href: "/tienda" },
  { label: "Guias", href: "/guias" },
  { label: "Galeria", href: "/galeria" },
  { label: "Roles", href: "/roles" },
  { label: "Estado", href: "/estado" }
];

export const news = [
  {
    title: "Temporada IX: Invasion",
    category: "Operacion activa",
    date: "2026-05-07",
    description: "Banov queda bajo una senal militar fragmentada: mutaciones, tecnologia orbital y patrullas que ya no responden a ningun mando humano.",
    image: "alien-rift",
    content: [
      "La Temporada IX transforma Banov en un territorio bajo cuarentena. Las rutas conocidas siguen existiendo, pero ahora estan atravesadas por senales anomalas, zonas biologicas y eventos que cambian la forma de moverse.",
      "La administracion ira activando misiones, puntos calientes y cambios de economia desde Discord. Cada noticia de temporada funcionara como archivo de lore y como aviso operativo para jugadores nuevos y veteranos."
    ]
  },
  {
    title: "Protocolo de zonas rojas",
    category: "Servidor",
    date: "2026-05-05",
    description: "Las zonas PVP y KOTH reciben nueva senaletica, reglas de conflicto y alertas para supervivientes que crucen el limite operativo.",
    image: "red-zone",
    content: [
      "Antes de entrar en una zona roja, revisa siempre la normativa actual del servidor. La senaletica visual y los avisos de Discord marcan donde el riesgo cambia y donde puede haber enfrentamientos directos.",
      "KOTH y eventos especiales se tratan como operaciones de conflicto. La entrada implica exposicion, perdida posible de equipo y necesidad de planificar retirada, comunicacion y cobertura."
    ]
  },
  {
    title: "Economia de facciones",
    category: "Roles",
    date: "2026-05-01",
    description: "Transportes, comercio ilegal, chatarreria y servicios rurales se integran en la progresion social de Tierra de Nadie.",
    image: "faction-market",
    content: [
      "Los roles dan vida al servidor porque convierten la economia en interaccion real: transporte, recuperacion de materiales, venta rural, hosteleria y mercado negro.",
      "Las tarifas exactas deben editarse con los datos oficiales de administracion en data/site.ts. La estructura ya esta preparada para ampliar cada rol sin tocar el diseno."
    ]
  }
];

export const products = [
  {
    category: "Vehiculos",
    name: "Catalogo de helicopteros",
    description: "Catalogo visual de helicopteros disponibles para revisar dentro de la web mediante Canva.",
    price: "Consultar",
    image: "/tienda/helis.png",
    canvaUrl: "https://canva.link/odgp50j9a14o2gu"
  },
  {
    category: "Casas Premium",
    name: "Bases Premium",
    description: "Catalogo visual de bases premium disponibles para revisar dentro de la web mediante Canva.",
    price: "Consultar",
    image: "/tienda/casas.png",
    canvaUrl: "https://canva.link/bloefzf1rcs1hwr"
  },
  {
    category: "Prioridad de Cola",
    name: "Prioridad de cola - 1 mes",
    description: "1 mes de prioridad de cola.",
    price: "10 EUR",
    image: "/tienda/1mes.png",
    details: [
      "Cuando el servidor esta lleno, al ponerte en cola pasas a los primeros puestos para entrar.",
      "Si hay mas jugadores con prioridad esperando, los puestos se asignan por orden de entrada.",
      "La prioridad de cola tiene una duracion de 31 dias."
    ]
  },
  {
    category: "Prioridad de Cola",
    name: "Prioridad de cola - 6 meses",
    description: "Prioridad de cola aplicada durante 6 meses.",
    price: "50 EUR",
    image: "/tienda/6mes.png"
  },
  {
    category: "Skins",
    name: "Skins de ropa personalizada",
    description: "Ropa personalizada con vuestro logo o nombre.",
    price: "40 EUR",
    image: "/tienda/skins.jpg"
  },
  {
    category: "Vehiculos",
    name: "Skins de vehiculos terrestres",
    description: "Vehiculos personalizados con vuestro logo o nombre.",
    price: "30 EUR",
    image: "/tienda/vehiculos.jpg",
    details: ["Proximamente iremos anadiendo colecciones de skins de vehiculos."]
  },
  {
    category: "Vehiculos",
    name: "Skins de vehiculos aereos",
    description: "Vehiculos personalizados con vuestro logo o nombre.",
    price: "40 EUR",
    image: "/tienda/aereo.png",
    details: [
      "Proximamente iremos anadiendo colecciones de skins de vehiculos.",
      "Todos los vehiculos deben ser comprados antes en el juego con la moneda del servidor.",
      "Una vez hecha la donacion, cambiaremos tu vehiculo por la skin."
    ]
  },
  {
    category: "Skins",
    name: "Bandera personalizada",
    description: "Bandera personalizada con vuestro logo o nombre.",
    price: "10 EUR",
    image: "/tienda/bandera.png"
  },
  {
    category: "Skins",
    name: "Mesa especial de skins",
    description: "Mesa para pintar armas en diferentes camuflajes y colores.",
    price: "30 EUR",
    image: "/tienda/armas.jpg",
    details: [
      "Si guardas tus armas en algun almacenamiento antilag, se despintaran y tendras que volver a pintarlas.",
      "Esta mesa solo podra usarla el grupo. Si se detecta que se entregan armas pintadas a otros jugadores, podra haber sancion.",
      "Precio durante todo un wipe entero.",
      "Incluye de regalo mesa de reparacion para reparar todo a estado nuevo y mesa de municion para guardar y recargar municion con un solo click."
    ]
  },
  {
    category: "Varios",
    name: "Pouch seguro",
    description: "Pouch seguro para ampliar almacenamiento protegido.",
    price: "Desde 10 EUR",
    image: "/tienda/pouch.png",
    details: ["Vip: 36 slots por 10 EUR", "Ultra: 48 slots por 20 EUR"]
  },
  {
    category: "Varios",
    name: "Rol VIP",
    description: "Paquetes VIP con rol en Discord, pouch seguro y ventajas de temporada.",
    price: "Desde 15 EUR",
    image: "/tienda/vip.png",
    details: [
      "Vip: rol VIP en Discord mas pouch VIP por 15 EUR.",
      "Vip Plata: rol VIP en Discord, pouch VIP y 1 mes de pase de batalla por 20 EUR.",
      "Vip Oro: rol VIP en Discord, prioridad de 1 mes, 1 mes de pase de batalla y pouch seguro Ultra por 30 EUR."
    ]
  },
  {
    category: "Varios",
    name: "Tag de clan personalizado",
    description: "Haz que tu clan se diferencie del resto con un tag unico.",
    price: "10 EUR",
    image: "/tienda/tag.png",
    details: ["Elige los colores que quieras.", "Marca tu estilo y presume en el servidor."]
  },
  {
    category: "Varios",
    name: "Mejoras de Discord Boost",
    description: "Dos mejoras del servidor para recibir rol Server Booster especial en Discord.",
    price: "2 Boosts",
    image: "/tienda/boost.png",
    discordBoost: true,
    details: ["Incluye mochila TDN.", "Incluye SCAR-H con skin especial lava."]
  }
];

export const guides = [
  {
    title: "Granja de Pollos",
    description: "Produccion animal, ciclo de mantenimiento y venta segura para supervivientes que prefieren economia PVE.",
    videoUrl: "https://www.youtube.com/watch?v=aYbIbS1mnlk&t=22s",
    content: [
      "Esta guia usa video porque el proceso se entiende mejor viendo la colocacion, el mantenimiento y el ciclo completo.",
      "Usa la granja como base economica tranquila: organiza comida, revisa tiempos y evita dejar materiales expuestos en rutas transitadas."
    ]
  },
  {
    title: "Mineria",
    description: "Ruta de extraccion, herramientas necesarias y recomendaciones para reducir exposicion en zonas de paso.",
    image: "/guias/mineria.jpg",
    content: [
      "Prepara pico o herramienta equivalente, comida, bebida y espacio de inventario antes de salir. La mineria suele requerir repetir trayectos, asi que conviene viajar ligero y reservar espacio para mineral.",
      "No conviertas la zona de extraccion en una base improvisada. Entra, trabaja, separa lo valioso y abandona la zona antes de que otros jugadores puedan leer tu rutina.",
      "Para grupos, divide funciones: una persona extrae, otra vigila accesos y otra espera con transporte en un punto discreto. La seguridad importa mas que llenar el inventario en un solo viaje."
    ]
  },
  {
    title: "Destilacion de alcohol",
    description: "Proceso de produccion, almacenamiento y entrega como actividad economica secundaria.",
    image: "/guias/alcohol.JPG",
    content: [
      "La destilacion funciona como actividad de economia secundaria. Reune materias primas, protege el punto de produccion y evita hacerlo visible desde rutas principales.",
      "Guarda el producto final en lotes pequenos para no perder todo en un incidente. Si el servidor exige entrega o validacion por rol, coordina la venta por los canales oficiales.",
      "Este tipo de trabajo encaja bien con tabernas, transporte y comercio P2P, porque genera movimiento social sin obligar a entrar en zonas PVP."
    ]
  },
  {
    title: "Minado de Bitcoins",
    description: "Guia de instalacion, energia, defensa del equipo y retirada de beneficios.",
    videoUrl: "https://youtu.be/F7XdsLfJsNA?si=50dktX71nxzqRmT",
    content: [
      "El video cubre el montaje del sistema. Vigila energia, ubicacion y acceso, porque un equipo rentable tambien se convierte en objetivo.",
      "No acumules beneficios sin retirar durante demasiado tiempo. Define una rutina de mantenimiento y una ruta de salida antes de dejar el equipo trabajando."
    ]
  },
  {
    title: "Robar Cajero",
    description: "Operacion de riesgo con ruido, exposicion y ventana de respuesta. Planifica entrada, cobertura y salida.",
    image: "/guias/cajero.png",
    content: [
      "Robar un cajero debe tratarse como una operacion corta. Antes de empezar, revisa accesos, cobertura, vehiculo de salida y posibles puntos de emboscada.",
      "El ruido y el tiempo juegan en tu contra. Mientras una persona ejecuta la accion, otra deberia mirar carretera, edificios cercanos y angulos altos.",
      "No improvises la retirada. Marca un punto de reunion fuera de la zona y reparte el dinero o el botin cuando ya no haya contacto visual con el objetivo."
    ]
  },
  {
    title: "KOTH",
    description: "Controla la zona activa, resiste oleadas de jugadores y extrae recompensa antes de quedar atrapado.",
    image: "/guias/koth.png",
    content: [
      "KOTH es una zona de conflicto. Entrar significa aceptar combate, perdida de equipo y presion constante hasta que termine la ventana activa.",
      "No vayas directo al centro sin informacion. Observa movimiento, espera disparos, identifica rutas de entrada y decide si tu grupo busca controlar, hostigar o extraer recompensas.",
      "La retirada es parte del plan. Ganar la zona y morir saliendo sigue siendo perder la operacion."
    ]
  },
  {
    title: "Venta de armas",
    description: "Canales, requisitos y conducta esperada para operaciones de intercambio.",
    image: "/guias/cajero.png",
    content: [
      "La venta de armas debe hacerse con reglas claras. Define precio, lugar, condiciones de entrega y si el intercambio necesita mediador o ticket.",
      "Evita zonas abiertas y puntos obvios. Un buen trato necesita control visual, salida limpia y comunicacion breve.",
      "Si el servidor marca limitaciones para armamento ilegal, respeta siempre la normativa actual antes de publicar o aceptar encargos."
    ]
  },
  {
    title: "Trader P2P",
    description: "Comercio entre jugadores con normas de seguridad, comprobacion y ticket si surge disputa.",
    image: "/guias/p2p.jpg",
    content: [
      "El trader P2P se basa en confianza, pero conviene operar con metodo. Confirma producto, cantidad, precio y punto de encuentro antes de moverte.",
      "Para objetos caros, usa capturas o mensajes claros en Discord. Si hay disputa, la administracion podra revisar mejor lo ocurrido.",
      "No mezcles comercio con combate salvo que la zona y la normativa lo permitan. Una economia seria necesita reglas limpias."
    ]
  },
  {
    title: "Regalos por completar albumes",
    description: "Entrega de colecciones, validacion y recompensas asociadas al progreso del album.",
    image: "/guias/mochilas.png",
    images: [
    "/guias/coche.png",
  ],
    content: [
      "Cuando completes un album, prepara captura o prueba del progreso antes de pedir recompensa. Eso acelera la validacion y evita revisiones repetidas.",
      "Las recompensas pueden depender de temporada, disponibilidad y normas de administracion. Consulta Discord antes de asumir premios concretos.",
      "Guarda los objetos de coleccion en un lugar seguro hasta tener confirmacion de entrega o canje."
    ]
  },
  {
    title: "Zonas prohibidas construir",
    description: "Listado operativo de zonas restringidas para mantener rendimiento, eventos y equilibrio PVE/PVP.",
    image: "/guias/prohibido.png",
    content: [
      "No construyas en zonas de evento, traders, areas militares sensibles, carreteras principales, puntos de spawn o ubicaciones que bloqueen rutas de juego.",
      "Tambien deben evitarse bases que afecten al rendimiento, cierren accesos publicos o interfieran con KOTH, misiones y zonas administrativas.",
      "Antes de invertir materiales en una base grande, pregunta en Discord o abre ticket. Es mejor validar ubicacion que desmontar despues por incumplimiento."
    ]
  }
];

export const roles = [
  {
    name: "La Osa Borracha",
    type: "Bar: El Ultimo Trago",
    description: "La Osa Borracha es tu refugio cuando el cuerpo pide descanso y el estomago algo serio.",
    image: "/roles/losa.png",
    details: [
      "Aqui venderas tus licores a mejor precio que en Caza y Pesca, asi que si destilas, saqueas o traficas, este es tu sitio.",
      "Un punto de encuentro para mercenarios, viajeros y supervivientes curtidos. Si buscas comer bien, beber mejor y sacar mas beneficio, La Osa Borracha siempre tiene la puerta abierta.",
      "Cuando los miembros del rol no esten en el bar, podreis vender en la comerciante de Comida de Mercado Central."
    ],
    duties: [
      "Venta de cerveza fria y licores para templar el animo",
      "Filetes cocinados, preparados para sobrevivir un dia mas",
      "Cafe caliente para mantenerte despierto cuando el cansancio aprieta",
      "Compra de licores con mejor precio que Caza y Pesca"
    ],
    rates: ["Licores vendidos a mejor precio que en Caza y Pesca", "Venta alternativa en Mercado Central si no hay rol presente"],
    accent: "toxic"
  },
  {
    name: "Taxista / Transporte",
    type: "Transporte de supervivientes",
    description: "Servicio de traslado seguro para jugadores por tierra o aire. Ideal para viajes rapidos, mudanzas y extracciones en zonas complicadas.",
    image: "/roles/taxi.jpg",
    details: [
      "El servicio cubre taxi aereo, traslados terrestres, mudanzas y extracciones de emergencia.",
      "Pago completo antes del traslado. Armas guardadas durante el trayecto. El piloto o conductor decide la ruta.",
      "Disparar desde el helicoptero cancela el servicio. No hay reembolso por causas externas.",
      "Formas de pago: efectivo unicamente o pago mixto con objetos equivalentes como municion, comida, herramientas u otros items utiles."
    ],
    duties: [
      "Taxi aereo para vuelos cortos, medios y largos",
      "Mudanzas aereas de base, mochilas, cajas y extracciones",
      "Traslados terrestres entre pueblos, ciudades, costa e interior",
      "Transporte con loot y espera controlada"
    ],
    rates: [
      "Taxi aereo: vuelo corto 15000 RUB, vuelo medio 25000 RUB, vuelo largo 40000 RUB",
      "Taxi aereo: pasajero extra +5000 RUB, zona peligrosa +10000 RUB",
      "Mudanza aerea: basica 30000 RUB, base completa 60000-80000 RUB, extraccion de emergencia 50000 RUB",
      "Espera aerea: 5000 RUB cada 5 min",
      "Traslado terrestre corto: 1500 RUB",
      "Traslado terrestre medio: 3000 RUB",
      "Traslado terrestre largo: 5000 RUB",
      "Grupos: precio base +500 RUB por pasajero",
      "Transporte con loot: +1000 RUB",
      "Espera terrestre corta: 500 RUB cada 5 min",
      "Mudanza terrestre: 4000 RUB, un solo viaje"
    ],
    accent: "cyan"
  },
  {
    name: "Santo Escroto",
    type: "La Orden del Sacro Cuelgue",
    description: "Unos monjes muy peculiares. Dan misa, comercian y coleccionan cosas que harian vomitar a un cientifico.",
    image: "/roles/santo.png",
    details: [
      "Somos la Orden que bendice al que paga, purifica al que comercia y exorciza al que regatea.",
      "Si no hay monjes conectados, el Altar Mecanico de Santo Escroto sigue operativo para emergencias.",
      "Podras vender tus partes mutantes a un precio mas humilde. Las compras seran algo mas caras, porque la fe cuesta.",
      "Debes entrar con tu botin y salir con tu dinero. Asi funciona el milagro."
    ],
    duties: [
      "Compra y venta de partes mutantes: ojos, garras, visceras, tentaculos y otros restos",
      "Aceptacion de calaveras de zombies como ofrenda",
      "Trueque con armas cuerpo a cuerpo",
      "Comercio con Bitcoins bendecidos"
    ],
    rates: ["Sin monjes conectados: ventas a precio reducido", "Sin monjes conectados: compras mas caras mediante altar mecanico"],
    accent: "alert"
  },
  {
    name: "Chatarreria",
    type: "Herramientas, recuperacion y mineria",
    description: "Centro de chatarra, herramientas, almacenamientos y maquinaria para transformar materiales en valor.",
    image: "/roles/chatarra.jpg",
    details: [
      "Aqui encontraras herramientas, armas cuerpo a cuerpo para defenderte, almacenamientos para guardar loot y maquinas mineras para fundir lingotes y piedras preciosas.",
      "Tambien se ofrece montaje de placas solares.",
      "La chatarra de hoy puede ser el tesoro de manana. No la subestimes."
    ],
    duties: [
      "Venta de herramientas",
      "Venta de armas cuerpo a cuerpo",
      "Venta de almacenamientos",
      "Venta de maquina minera",
      "Montaje de placas solares",
      "Compra de herramientas usadas, armas cuerpo a cuerpo gastadas, lingotes y piedras preciosas"
    ],
    rates: ["Con chatarrero presente: precio completo", "Sin chatarrero: maquina expendedora con ventas al 50% del valor", "Sin chatarrero: compras un 20% mas caras"],
    accent: "steel"
  },
  {
    name: "Caza y Pesca",
    type: "Naturaleza, pesca y trofeos",
    description: "Todo lo necesario para vivir de la naturaleza y convertir pesca, caza y conservas en beneficio.",
    image: "/roles/caza.png",
    details: [
      "Aqui encontraras venta de trampas, utensilios para la pesca y la caza, y herramientas para sobrevivir lejos de las rutas mas transitadas.",
      "Si quieres mas beneficios, busca al cazador."
    ],
    duties: [
      "Venta de trampas y utensilios para pesca y caza",
      "Compra de peces frescos",
      "Compra de latas de conservas",
      "Compra de pieles, cabezas de animales y trofeos"
    ],
    rates: ["Con cazador presente: precio completo", "Sin cazador presente: maquina expendedora con ventas al 50% del valor", "Sin cazador presente: compras un 20% mas caras"],
    accent: "toxic"
  },
  {
    name: "SEPRONA",
    type: "Cuerpo de orden",
    description: "El SEPRONA es la fuerza encargada de mantener el orden en el servidor.",
    image: "/roles/seprona.jpg",
    details: [
      "La administracion estara al tanto de todo lo relacionado con este rol.",
      "Si no se cumple correctamente, habra consecuencias.",
      "El SEPRONA no es solo rol: es ley y orden en el servidor. Piensatelo dos veces antes de jugartela delante de ellos."
    ],
    duties: [
      "Controlar y sancionar el trafico de drogas",
      "Confiscar y multar por armas ilegales",
      "Vigilar el uso indebido de vehiculos fuera de garajes",
      "Imponer las multas correspondientes segun la infraccion"
    ],
    rates: ["Multas segun infraccion", "Confiscacion cuando proceda por normativa"],
    accent: "cyan"
  },
  {
    name: "Armero ilegal",
    type: "Armeria",
    description: "Aqui podras vender tus armas ilegales, con cuidado porque el SEPRONA puede pisarte los talones.",
    image: "/roles/armeria.png",
    details: [
      "Ideal para urgencias o si necesitas hacer espacio rapidamente en tu inventario.",
      "Recomendamos acudir siempre al armero si esta disponible; la diferencia de beneficio es notable."
    ],
    duties: ["Compra de armas ilegales", "Venta mediante armero presente", "Venta alternativa por maquina expendedora cuando no haya armero"],
    rates: ["Con armero presente: obtendras un 20% del precio de compra al vender tus armas", "Sin armero presente: venta por maquina expendedora al 10%", "Sin armero presente: compras un 20% mas caras"],
    accent: "alert"
  }
];

export const staff = [
  {
    name: "Bola8ttv",
    role: "Founder y creador",
    image: "/galeria/red.gif",
    tag: "El que apreta el boton rojo"
  },
  {
    name: "Zacarias Tajada",
    role: "Administrador",
    image: "/galeria/gato.gif",
    tag: "Departamento de decisiones serias"
  },
  {
    name: "Paco Rupto",
    role: "Administrador",
    image: "/galeria/susto.gif",
    tag: "Control de danos y sustos"
  },
  {
    name: "Zavel",
    role: "Administrador",
    image: "/galeria/radar.gif",
    tag: "Radar de tickets raros"
  },
  {
    name: "Foundead ESP",
    role: "Administrador",
    image: "/galeria/noche.gif",
    tag: "Protocolo nocturno"
  },
  {
    name: "Ender",
    role: "Administrador",
    image: "/galeria/inspeccion.gif",
    tag: "Modo inspeccion permanente"
  },
  {
    name: "Naranjitor",
    role: "Administrador",
    image: "/galeria/caos.gif",
    tag: "Orden, caos y cafe"
  },
  {
    name: "fankz",
    role: "Administrador",
    image: "/galeria/frama.gif",
    tag: "Unidad anti dramas"
  },
  {
    name: "Rionshen",
    role: "Soporte",
    image: "/galeria/protector.gif",
    tag: "Primer auxilio de tickets"
  },
  {
    name: "Oricuber",
    role: "Soporte",
    image: "/galeria/pelea.gif",
    tag: "Soporte de campo"
  }
];

export const galleryClips = [
  {
    title: "Clip operativo 01",
    description: "Archivo Medal de DayZ capturado por la comunidad de Tierra de Nadie.",
    url: "https://medal.tv/games/dayz/clips/mDsSyicIb6FEEZ-Cc?invite=cr-MSxyZXIsNTM3MzY2NDk5"
  },
  {
    title: "Clip operativo 02",
    description: "Momento de servidor archivado para la galeria de la Temporada IX.",
    url: "https://medal.tv/es/games/dayz/clips/mDqxcxdnqOOGqrwB2?invite=cr-MSxyR1gsNTM3MzY2NDk5&v=24"
  },
  {
    title: "Clip operativo 03",
    description: "Registro de accion y supervivencia en Banov.",
    url: "https://medal.tv/es/games/dayz/clips/mD5aUpQLcSvvCRV4Q?invite=cr-MSxKdzEsNTM3MzY2NDk5&v=34"
  }
];

export const galleryImages = [
  { title: "Archivo DJ", image: "/galeria/dj.png" },
  { title: "Patrulla Central", image: "/galeria/poli.png" },
  { title: "Unidad de Campo", image: "/galeria/poli2.png" },
  { title: "Control de Zona", image: "/galeria/poli3.png" }
];

export const mapIntel = {
  title: "BANOV",
  subtitle: "Zona de supervivencia contaminada",
  description: "Banov combina bosques densos, instalaciones industriales y nucleos urbanos expuestos. En Temporada IX la region queda marcada por tecnologia abandonada, senales anomalas y mutaciones que alteran las rutas seguras.",
  bullets: ["PVE estructurado para progresion y roles", "PVP localizado en eventos, KOTH y zonas declaradas", "Economia viva con transporte, comercio y oficios", "Lore alienigena integrado en eventos y ambientacion"]
};

export const footerLinks = [
  ...navItems,
  { label: "Discord", href: serverConfig.discordUrl },
  { label: "Conectar", href: serverConfig.connectUrl }
];
