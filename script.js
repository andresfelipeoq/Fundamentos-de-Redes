(function () {
"use strict";
/* ===== Contenido del curso ===== */
const MODULES = [
{ title:"Introducción a las redes", sub:"Qué es una red y para qué sirve",
  intro:"Casi todo lo que haces hoy en un computador o en un teléfono depende de una red. Este módulo explica la idea base, los tipos de red y por qué importan al desarrollar aplicaciones web.",
  tools:["LAN","WAN","WLAN","Internet"],
  topics:[
  {t:"¿Qué es una red de computadoras?",
   what:"Es un conjunto de dispositivos (computadores, teléfonos, servidores, cámaras, sensores) conectados entre sí para compartir datos, recursos y servicios. Cada dispositivo se llama nodo o host, y se comunican siguiendo reglas comunes llamadas protocolos.",
   why:"En 2027 en adelante la red conecta mucho más que computadores: automóviles, hogares inteligentes, fábricas (IoT) y agentes de inteligencia artificial que consumen servicios por internet. Quien entiende la red entiende por qué una aplicación es rápida, segura o falla.",
   ex:"Cuando abres una página, tu equipo (cliente) pide información a un servidor, y la respuesta viaja por muchos dispositivos intermedios en milisegundos.",
   lab:"explorador"},
  {t:"Tipos de redes: LAN, WAN y WLAN",
   what:"LAN (Local Area Network) cubre un espacio pequeño como una casa, oficina o laboratorio. WAN (Wide Area Network) une redes en grandes distancias, y internet es la WAN más grande. WLAN es una LAN inalámbrica, es decir, la que usa Wi-Fi.",
   why:"Se avanza hacia redes híbridas: Wi-Fi 7, 5G privado y SD-WAN, que une sedes con enlaces de distintos proveedores gestionados por software. Elegir el tipo correcto define costo, velocidad y seguridad.",
   ex:"Tu Wi-Fi de casa es una WLAN dentro de una LAN, y esa LAN sale a internet (WAN) a través del proveedor.",
   lab:"tipos"},
  {t:"Ventajas y aplicaciones de las redes en el desarrollo web",
   what:"Las redes permiten compartir archivos e impresoras, centralizar bases de datos, probar sitios en servidores locales, trabajar en equipo con repositorios y desplegar aplicaciones al público mediante la nube.",
   why:"El desarrollo moderno es distribuido: microservicios, APIs, contenedores y computación en el borde (edge) se comunican por red. Un desarrollador que domina redes depura más rápido y diseña aplicaciones más rápidas y confiables.",
   ex:"Un frontend en tu computador consulta una API en la nube que a su vez consulta una base de datos en otra red. Cada salto es un punto donde puede haber latencia o fallas.",
   lab:"casos"}]},
{ title:"Componentes de una red", sub:"Dispositivos, medios y tarjetas de red",
  intro:"Una red se arma con piezas que cumplen funciones distintas. Conocerlas permite diagnosticar problemas físicos y decidir qué comprar.",
  tools:["Switch","Router","UTP","NIC"],
  topics:[
  {t:"Dispositivos de red: switch, router, módem y punto de acceso",
   what:"El módem convierte la señal del proveedor en datos para tu red. El router conecta redes distintas y decide la ruta de los paquetes. El switch conecta equipos dentro de una misma red usando direcciones MAC. El punto de acceso (AP) ofrece Wi-Fi a los equipos inalámbricos.",
   why:"Los equipos actuales integran varias funciones y se gestionan desde la nube, con redes malla (mesh) y administración automática. Saber qué hace cada uno evita comprar de más o configurar mal.",
   ex:"El aparato de tu casa suele ser módem, router, switch y punto de acceso en una sola caja.",
   lab:"dispositivos"},
  {t:"Medios de transmisión: cableado UTP y redes inalámbricas",
   what:"El cable UTP (par trenzado sin blindaje) con conectores RJ-45 es el medio más común en redes locales; sus categorías definen velocidad y distancia. La fibra óptica usa luz y cubre largas distancias. Las redes inalámbricas usan ondas de radio.",
   why:"La demanda de velocidad crece con video 4K, nube y realidad aumentada. Wi-Fi 7 supera los 30 Gbps teóricos y se prepara Wi-Fi 8, pero el cable sigue siendo la opción más estable y de menor latencia.",
   ex:"Una cámara de seguridad o un servidor se conectan por cable; un teléfono, por Wi-Fi.",
   lab:"medios"},
  {t:"Tarjeta de red (NIC) y puertos",
   what:"La NIC es el componente que conecta un equipo a la red y tiene una dirección física única, la MAC, de 48 bits. Los puertos tienen dos sentidos: el puerto físico (donde conectas el cable) y el puerto lógico, un número de 0 a 65535 que identifica un servicio dentro del equipo.",
   why:"Las NIC de 2.5, 10 y más Gbps ya llegan a equipos comunes, y las tarjetas inteligentes (SmartNIC) descargan trabajo de seguridad. Conocer los puertos lógicos es esencial para firewalls y servidores web.",
   ex:"Un servidor web escucha en el puerto 80 (HTTP) y 443 (HTTPS); una base de datos MySQL, en el 3306.",
   lab:"puertos"}]},
{ title:"Direccionamiento IP y subredes", sub:"Direcciones, máscaras y herramientas",
  intro:"Cada equipo necesita una dirección para ser encontrado. Aquí aprenderás a leerla, calcularla y comprobarla con herramientas reales.",
  tools:["ipconfig","ping","IPv4","IPv6"],
  topics:[
  {t:"Concepto de dirección IP",
   what:"Es el identificador lógico de un equipo en una red. IPv4 usa 32 bits escritos en cuatro números de 0 a 255 (ejemplo 192.168.1.10). IPv6 usa 128 bits en hexadecimal y ofrece una cantidad prácticamente ilimitada de direcciones.",
   why:"Las direcciones IPv4 se agotaron, y por eso IPv6 se adopta con fuerza: la mayoría del tráfico móvil ya lo usa. Los desarrolladores deben preparar sus aplicaciones para ambos protocolos (dual-stack).",
   ex:"127.0.0.1 es tu propio equipo (localhost) y se usa al probar un servidor local.",
   lab:"calc"},
  {t:"Clases de direcciones y máscaras de subred",
   what:"Clásicamente: clase A (1-126), B (128-191), C (192-223), D multicast y E reservada. La máscara de subred separa la parte de red de la parte de host, y se escribe como 255.255.255.0 o en notación CIDR (/24). Hoy se usa CIDR en lugar de clases.",
   why:"Dividir en subredes mejora el orden, el rendimiento y la seguridad, al aislar departamentos, servidores e invitados. Es la base de las redes en la nube (VPC) y de la segmentación Zero Trust.",
   ex:"Una red /24 permite 254 equipos; una /26, solo 62. Divide una red con el laboratorio de abajo.",
   lab:"subredes"},
  {t:"Configuración básica de direcciones IP",
   what:"Para funcionar, un equipo necesita dirección IP, máscara, puerta de enlace (gateway, normalmente el router) y servidor DNS. Las direcciones privadas (10.x.x.x, 172.16-31.x.x y 192.168.x.x) se usan dentro de la red local y no se enrutan en internet.",
   why:"Los errores de configuración son la causa más común de fallas de conectividad. La automatización (DHCP, Infraestructura como Código) reduce estos errores a escala.",
   ex:"Si tu gateway no está en la misma subred que tu IP, no podrás salir a internet.",
   lab:"panel"},
  {t:"Herramientas: ipconfig y ping",
   what:"ipconfig (en Windows; ifconfig o ip addr en Linux y macOS) muestra tu configuración de red. ping envía mensajes ICMP a otro equipo y mide si responde y en cuánto tiempo. Otras útiles: nslookup para DNS y tracert para ver la ruta.",
   why:"Son el primer paso de todo diagnóstico, y se complementan hoy con paneles de observabilidad. Entenderlas permite saber si el fallo está en tu equipo, en la red o en el servidor.",
   ex:"Practica en la terminal simulada: escribe help para ver los comandos.",
   lab:"terminal"}]},
{ title:"Modelos OSI y TCP/IP", sub:"Capas y protocolos",
  intro:"Para no estudiar la red como una masa confusa, se divide en capas. Cada capa hace una tarea y confía en la capa de abajo.",
  tools:["OSI","TCP/IP","HTTP","DNS"],
  topics:[
  {t:"Capas del modelo OSI y su función",
   what:"OSI divide la comunicación en 7 capas: Física, Enlace de datos, Red, Transporte, Sesión, Presentación y Aplicación. Al enviar, los datos bajan por las capas recibiendo cabeceras (encapsulación); al recibir, suben y se retiran.",
   why:"Es el lenguaje universal para diagnosticar: 'es un problema de capa 1' significa cables o señal. En redes definidas por software y en la nube sigue siendo la guía mental para ubicar fallas y controles de seguridad.",
   ex:"Pulsa cada capa abajo y luego sigue el viaje de un mensaje por la encapsulación.",
   lab:["osi","encap"]},
  {t:"Relación con el modelo TCP/IP",
   what:"TCP/IP es el modelo real de internet y tiene 4 capas: Acceso a red, Internet, Transporte y Aplicación. Equivale a OSI así: Aplicación agrupa las capas 5, 6 y 7; Transporte es la 4; Internet es la 3; Acceso a red agrupa las capas 1 y 2.",
   why:"OSI sirve para enseñar y TCP/IP para construir. Nuevos protocolos como QUIC y HTTP/3 (sobre UDP) reducen la latencia y muestran que las capas evolucionan sin romper el modelo.",
   ex:"TCP garantiza la entrega ordenada (carga una página); UDP prioriza la velocidad (videollamadas, juegos).",
   lab:"equiv"},
  {t:"Protocolos más comunes: HTTP, HTTPS, DNS, DHCP y FTP",
   what:"HTTP transfiere páginas web; HTTPS es HTTP cifrado con TLS; DNS traduce nombres a direcciones IP; DHCP entrega configuración IP automática; FTP transfiere archivos (su versión segura es SFTP).",
   why:"HTTPS es hoy el estándar obligatorio, DNS sobre HTTPS protege las consultas, y HTTP/3 acelera la web. FTP sin cifrar está en desuso por seguridad.",
   ex:"Escribir ejemplo.com activa DNS (busca la IP) y luego HTTPS (descarga la página).",
   lab:"protocolos"}]},
{ title:"Configuración y pruebas de red local", sub:"Armar, asignar IP y comprobar",
  intro:"Ahora se pasa a la práctica: conectar equipos, asignar direcciones y verificar que se ven entre sí.",
  tools:["Panel de control","DHCP","ping","Gateway"],
  topics:[
  {t:"Conexión física y lógica de una red simple",
   what:"La conexión física es el cableado y los equipos (cable al switch, router, Wi-Fi). La conexión lógica es la configuración: direcciones IP, máscara, puerta de enlace y DNS. Ambas deben estar bien para que haya comunicación.",
   why:"Un diagnóstico ordenado parte de abajo: primero lo físico, luego lo lógico y al final la aplicación. Ese método ahorra horas de búsqueda.",
   ex:"Dos computadores conectados a un mismo switch con IP 192.168.1.10 y 192.168.1.11 pueden verse entre sí.",
   lab:"armar"},
  {t:"Asignación de IP estática y dinámica",
   what:"La IP estática se escribe a mano y no cambia (servidores, impresoras, cámaras). La dinámica la entrega un servidor DHCP mediante cuatro pasos: Discover, Offer, Request y Acknowledge.",
   why:"En redes grandes se combina DHCP con reservas por MAC, y se despliega IPv6 con autoconfiguración. La regla es: estática para lo que debe encontrarse siempre, dinámica para el resto.",
   ex:"Tu teléfono recibe IP por DHCP al conectarse al Wi-Fi; el servidor de la oficina tiene una IP fija.",
   lab:"dhcp"},
  {t:"Pruebas de conectividad entre equipos",
   what:"Se comprueba con ping al propio equipo (127.0.0.1), luego a otro equipo, después al gateway y por último a un servidor de internet. Si falla un paso, ahí está el problema.",
   why:"Esta secuencia, de adentro hacia afuera, aísla fallas en segundos. Las herramientas modernas la automatizan, pero la lógica es la misma.",
   ex:"Si responde el gateway pero no internet, el problema está en el proveedor o en el DNS.",
   lab:"conectividad"},
  {t:"Herramientas gráficas: Panel de control y configuraciones de red",
   what:"En Windows se abre Configuración, Red e Internet, y se editan las propiedades del adaptador (IPv4 automático o manual). En macOS y Linux está en Ajustes de red. Permiten cambiar IP, máscara, gateway y DNS sin comandos.",
   why:"Aunque se automatice, entender cada campo permite corregir una red de casa o una oficina. Prueba el panel simulado, que valida lo que escribes.",
   ex:"Elige configuración manual y escribe una IP fuera de la subred del gateway para ver el error.",
   lab:"panel"}]},
{ title:"Redes y seguridad web", sub:"Firewall, NAT y buenas prácticas",
  intro:"Una red expuesta es una red atacada. Este módulo muestra las ideas básicas para proteger la red donde corren tus aplicaciones.",
  tools:["Firewall","NAT","VPN","Zero Trust"],
  topics:[
  {t:"Introducción a la seguridad en redes",
   what:"Es el conjunto de prácticas para proteger la confidencialidad, integridad y disponibilidad de los datos que viajan y se almacenan. Amenazas frecuentes: espionaje del tráfico, suplantación, malware, escaneo de puertos y denegación de servicio (DDoS).",
   why:"Los ataques se automatizan con IA y crece la exposición por IoT y trabajo remoto. El modelo Zero Trust (nunca confiar, siempre verificar) reemplaza la idea de una red interna segura por defecto.",
   ex:"Una red Wi-Fi pública sin cifrado permite que otros vean el tráfico no protegido por HTTPS.",
   lab:"concep"},
  {t:"Conceptos básicos de firewall y NAT",
   what:"El firewall filtra el tráfico entrante y saliente según reglas (origen, destino, protocolo, puerto); se evalúa en orden y se aplica la primera regla que coincide. NAT traduce direcciones privadas a una pública, de modo que muchos equipos comparten una sola IP.",
   why:"NAT alargó la vida de IPv4, y con IPv6 la protección pasa totalmente al firewall y a la segmentación. Los firewalls de nueva generación inspeccionan aplicaciones y usan IA para detectar anomalías.",
   ex:"Tu router abre solo las conexiones que tú iniciaste; lo no solicitado desde internet se descarta.",
   lab:["firewall","nat"]},
  {t:"Buenas prácticas para proteger una red en aplicaciones web",
   what:"Cambiar credenciales por defecto, usar WPA3, mantener firmware actualizado, segmentar redes, cerrar puertos innecesarios, exigir HTTPS, aplicar mínimos privilegios, usar VPN y copias de seguridad, y monitorear registros.",
   why:"La seguridad ya es requisito legal y de negocio. Un solo equipo sin actualizar puede ser la puerta de entrada a toda la organización.",
   ex:"Marca las prácticas que ya cumples en el laboratorio y mira tu nivel.",
   lab:"buenas"}]},
{ title:"Aplicaciones web y redes", sub:"Rendimiento, pruebas, hosting y dominios",
  intro:"Aquí se unen los dos mundos: cómo la red influye en la experiencia del usuario y cómo una aplicación sale a internet.",
  tools:["Latencia","DNS","Hosting","Dominios"],
  topics:[
  {t:"Cómo una red afecta el rendimiento de aplicaciones web",
   what:"Influyen el ancho de banda (cuántos datos por segundo), la latencia (tiempo de ida y vuelta), la pérdida de paquetes y la distancia al servidor. Una página con muchas peticiones sufre más por latencia que por ancho de banda.",
   why:"El usuario abandona un sitio lento. Las CDN, HTTP/3, la compresión y los servidores en el borde acercan el contenido al usuario. En 2027 en adelante, 5G y satélite amplían la conectividad, pero la física de la distancia sigue existiendo.",
   ex:"Descargar 1 archivo grande depende del ancho de banda; cargar 100 archivos pequeños depende de la latencia.",
   lab:"rendimiento"},
  {t:"Pruebas de acceso a servidores locales y remotos",
   what:"Se prueba con ping, con el navegador (localhost:3000 o la IP del servidor) y con herramientas como curl y traceroute. Para entrar a un servidor remoto se usa SSH. DNS resuelve el nombre a la IP antes de conectar.",
   why:"Probar de forma local y remota detecta errores de puertos, firewall y DNS antes del lanzamiento. Entender la resolución DNS explica por qué un cambio tarda en propagarse.",
   ex:"Escribe un dominio en la simulación y mira cada paso de la resolución.",
   lab:"dns"},
  {t:"Introducción al hosting y dominios",
   what:"El hosting es el servicio que mantiene tu sitio en un servidor conectado a internet. Tipos: compartido, VPS, nube y dedicado, además de plataformas serverless. El dominio es el nombre legible (ejemplo.com), que se registra y se apunta a la IP del servidor mediante registros DNS (A, AAAA, CNAME).",
   why:"La nube y el despliegue automático hacen que publicar sea cuestión de minutos, con certificados HTTPS automáticos. Elegir bien hosting y dominio influye en rendimiento, costo, SEO y confianza.",
   ex:"Analiza una URL y descubre sus partes; luego elige el hosting según tu proyecto.",
   lab:["url","hosting"]}]}
];


/* ===== Aplicación e interacción ===== */
const LABS = {
  explorador: ["Explorador de redes", "Escribe un tipo de dispositivo o servicio (por ejemplo: router, servidor o impresora).", "Identificar"],
  tipos: ["Clasificador de redes", "Selecciona el alcance de la red que quieres identificar.", "Comprobar"],
  casos: ["Casos de uso", "Escribe una situación de trabajo o estudio para identificar cómo interviene la red.", "Analizar"],
  dispositivos: ["Identifica el dispositivo", "Selecciona la función que necesitas realizar.", "Comprobar"],
  medios: ["Medios de transmisión", "Selecciona el medio adecuado para el escenario.", "Comprobar"],
  puertos: ["Puertos de red", "Introduce un puerto lógico (por ejemplo: 443, 80 o 3306).", "Consultar"],
  calc: ["Calculadora IPv4", "Introduce una dirección IPv4 para validar su formato.", "Validar"],
  subredes: ["Práctica de subredes", "Selecciona una máscara CIDR para conocer los hosts utilizables.", "Calcular"],
  panel: ["Panel de configuración IP", "Introduce una dirección IPv4 y una puerta de enlace.", "Validar"],
  terminal: ["Terminal de red simulada", "Prueba comandos: help, ipconfig, ping 8.8.8.8, nslookup ejemplo.com o tracert ejemplo.com.", "Ejecutar"],
  osi: ["Modelo OSI", "Selecciona una capa del modelo OSI para conocer su función.", "Ver capa"],
  encap: ["Simulador de encapsulación", "Escribe un mensaje para observar cómo atraviesa las capas.", "Encapsular"],
  equiv: ["Comparador OSI y TCP/IP", "Selecciona una capa TCP/IP para ver su equivalencia en OSI.", "Comparar"],
  protocolos: ["Protocolos de red", "Escribe HTTP, HTTPS, DNS, DHCP, FTP o SFTP.", "Consultar"],
  armar: ["Armado de una red local", "Selecciona los elementos necesarios para conectar dos computadores en una LAN.", "Comprobar"],
  dhcp: ["Simulación DHCP", "Avanza por las cuatro etapas de asignación dinámica de IP.", "Iniciar"],
  conectividad: ["Prueba de conectividad", "Introduce una dirección IP de destino para simular una prueba ping.", "Probar"],
  concep: ["Conceptos de seguridad", "Selecciona el principio que deseas proteger.", "Consultar"],
  firewall: ["Reglas de firewall", "Selecciona una acción para el tráfico de red.", "Evaluar"],
  nat: ["Simulador NAT", "Introduce una IP privada para observar la traducción ilustrativa.", "Traducir"],
  buenas: ["Buenas prácticas de seguridad", "Marca las prácticas que aplicarías para proteger una red.", "Evaluar"],
  rendimiento: ["Rendimiento de red", "Introduce una latencia en milisegundos para interpretar el resultado.", "Analizar"],
  dns: ["Resolución DNS", "Escribe un dominio (por ejemplo: ejemplo.com).", "Resolver"],
  url: ["Analizador de URL", "Introduce una dirección web completa.", "Analizar"],
  hosting: ["Elección de hosting", "Selecciona el tipo de proyecto para conocer una opción de alojamiento.", "Recomendar"]
};

const LAB_OPTIONS = {
  tipos: [["LAN", "LAN"], ["WAN", "WAN"], ["WLAN", "WLAN"]],
  dispositivos: [["Conectar equipos en una LAN", "Switch"], ["Conectar redes diferentes", "Router"], ["Dar acceso Wi-Fi", "Punto de acceso"], ["Conectar con el proveedor", "Módem"]],
  medios: [["Conectar un servidor cercano", "UTP"], ["Cubrir larga distancia", "Fibra óptica"], ["Conectar un teléfono sin cable", "Wi-Fi"]],
  subredes: [["/24", "24"], ["/26", "26"], ["/27", "27"], ["/28", "28"]],
  osi: [["7. Aplicación", "7"], ["6. Presentación", "6"], ["5. Sesión", "5"], ["4. Transporte", "4"], ["3. Red", "3"], ["2. Enlace de datos", "2"], ["1. Física", "1"]],
  equiv: [["Acceso a red", "Acceso a red"], ["Internet", "Internet"], ["Transporte", "Transporte"], ["Aplicación", "Aplicación"]],
  armar: [["Computadores + switch + cables", "correcto"], ["Solo dos computadores sin conexión", "incorrecto"]],
  concep: [["Confidencialidad", "Confidencialidad"], ["Integridad", "Integridad"], ["Disponibilidad", "Disponibilidad"]],
  firewall: [["Permitir", "permitir"], ["Bloquear", "bloquear"]],
  hosting: [["Sitio personal pequeño", "Compartido"], ["Aplicación con recursos dedicados", "VPS"], ["Proyecto escalable", "Nube"], ["Control total del servidor", "Dedicado"]]
};

const LAB_DETAILS = {
  puertos: {"80":"HTTP: navegación web sin cifrado.","443":"HTTPS: navegación web cifrada con TLS.","53":"DNS: resolución de nombres de dominio.","67":"DHCP: servicio de asignación dinámica (servidor).","68":"DHCP: servicio de asignación dinámica (cliente).","21":"FTP: transferencia de archivos.","22":"SSH: acceso remoto seguro.","3306":"MySQL: servicio de base de datos."},
  protocolos: {http:"HTTP transfiere contenido web; por sí solo no cifra la comunicación.",https:"HTTPS protege HTTP mediante TLS.",dns:"DNS traduce nombres de dominio a direcciones IP.",dhcp:"DHCP asigna automáticamente parámetros de red.",ftp:"FTP transfiere archivos y no cifra el tráfico por defecto.",sftp:"SFTP transfiere archivos mediante SSH."},
  osi: {"7":"Aplicación: servicios de red usados por las aplicaciones.","6":"Presentación: formato, codificación y cifrado de datos.","5":"Sesión: establecimiento y administración de sesiones.","4":"Transporte: comunicación extremo a extremo; TCP y UDP.","3":"Red: direccionamiento lógico y enrutamiento IP.","2":"Enlace de datos: tramas y direcciones MAC.","1":"Física: señales, conectores y medios de transmisión."},
  equiv: {"Acceso a red":"Equivale a las capas 1 y 2 del modelo OSI.","Internet":"Equivale a la capa 3 (Red) del modelo OSI.","Transporte":"Equivale a la capa 4 (Transporte) del modelo OSI.","Aplicación":"Agrupa las capas 5, 6 y 7 del modelo OSI."}
};

const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const asArray = value => Array.isArray(value) ? value : [value];

function renderLab(kind, moduleIndex, topicIndex) {
  const cfg = LABS[kind] || ["Actividad práctica", "Explora el concepto y comprueba tu respuesta.", "Comprobar"];
  const id = `lab-${moduleIndex}-${topicIndex}`;
  let control = `<input type="text" id="${id}-value" autocomplete="off" placeholder="Escribe aquí tu respuesta" aria-label="Dato para la actividad">`;
  if (LAB_OPTIONS[kind]) {
    control = `<select id="${id}-value" aria-label="Selecciona una opción">${LAB_OPTIONS[kind].map(([label,value]) => `<option value="${escapeHTML(value)}">${escapeHTML(label)}</option>`).join("")}</select>`;
  } else if (kind === "terminal") {
    control = `<input type="text" id="${id}-value" autocomplete="off" placeholder="Escribe help" aria-label="Comando de terminal">`;
  } else if (kind === "buenas") {
    control = `<div class="checklist">${["Cambiar contraseñas predeterminadas","Activar WPA3 o cifrado fuerte","Actualizar firmware y software","Cerrar puertos innecesarios","Usar HTTPS y mínimos privilegios","Realizar copias de seguridad"].map((x,i)=>`<label class="check-option"><input type="checkbox" value="${i}"> ${x}</label>`).join("")}</div>`;
  } else if (kind === "dhcp") {
    control = `<div class="steps" id="${id}-steps">${["Discover","Offer","Request","Acknowledge"].map((x,i)=>`<button type="button" data-step="${i}" ${i===0?'class="on"':''}>${x}</button>`).join("")}</div>`;
  } else if (kind === "encap") {
    control = `<input type="text" id="${id}-value" autocomplete="off" placeholder="Hola, red" aria-label="Mensaje para encapsular">`;
  }
  return `<div class="lab" id="${id}" data-lab="${escapeHTML(kind)}"><h5>${escapeHTML(cfg[0])}</h5><p>${escapeHTML(cfg[1])}</p><div class="lab-control">${control}</div><button class="btn lab-action" type="button" data-lab-id="${id}" data-kind="${escapeHTML(kind)}">${escapeHTML(cfg[2])}</button><div class="out" id="${id}-out" role="status" aria-live="polite">El resultado aparecerá aquí.</div></div>`;
}

function runLab(kind, id) {
  const out = document.getElementById(`${id}-out`);
  const field = document.getElementById(`${id}-value`);
  const value = field ? field.value.trim() : "";
  const say = text => { out.textContent = text; };
  const validIPv4 = ip => {
    const parts = ip.split(".");
    return parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
  };
  if (kind === "calc") return say(validIPv4(value) ? `${value} es una dirección IPv4 con formato válido.` : "Dirección no válida. Usa cuatro números entre 0 y 255, separados por puntos.");
  if (kind === "panel") return say(validIPv4(value) ? `La dirección ${value} tiene formato IPv4 válido. Recuerda que gateway y equipo deben pertenecer a la misma subred.` : "Dirección IP no válida. Ejemplo: 192.168.1.10");
  if (kind === "puertos") return say(LAB_DETAILS.puertos[value] || (Number(value)>=0 && Number(value)<=65535 ? `El puerto ${value} está dentro del rango válido, pero no hay una descripción configurada en este ejercicio.` : "Introduce un número de puerto entre 0 y 65535."));
  if (kind === "protocolos") return say(LAB_DETAILS.protocolos[value.toLowerCase()] || "Protocolo no reconocido. Prueba HTTP, HTTPS, DNS, DHCP, FTP o SFTP.");
  if (kind === "dns") return say(/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9-]+)+$/i.test(value) ? `Simulación: el equipo consulta el DNS configurado para resolver ${value}. El servidor DNS responde con una dirección IP y el navegador puede iniciar la conexión.` : "Dominio no válido. Ejemplo: ejemplo.com");
  if (kind === "url") { try { const u = new URL(value); return say(`Protocolo: ${u.protocol}\nDominio: ${u.hostname}\nPuerto: ${u.port || "predeterminado"}\nRuta: ${u.pathname}`); } catch { return say("URL no válida. Incluye el protocolo, por ejemplo https://ejemplo.com"); } }
  if (kind === "terminal") {
    const cmd = value.toLowerCase();
    const responses = {help:"Comandos disponibles: ipconfig, ping 8.8.8.8, nslookup ejemplo.com, tracert ejemplo.com, clear.",ipconfig:"Adaptador Ethernet\nIPv4: 192.168.1.10\nMáscara: 255.255.255.0\nPuerta de enlace: 192.168.1.1", "ping 8.8.8.8":"Respuesta desde 8.8.8.8: bytes=32 tiempo=24 ms TTL=117\nPaquetes: enviados=4, recibidos=4, perdidos=0 (0% perdidos)","nslookup ejemplo.com":"Servidor DNS: 192.168.1.1\nNombre: ejemplo.com\nAddress: 93.184.216.34","tracert ejemplo.com":"1  192.168.1.1\n2  10.20.0.1\n3  Red del proveedor\n4  Destino alcanzado"};
    return say(cmd === "clear" ? "Terminal limpia." : (responses[cmd] || "Comando no reconocido. Escribe help para ver los comandos disponibles."));
  }
  if (kind === "subredes") { const bits=Number(value); const hosts=Math.pow(2,32-bits)-2; return say(`Una red /${bits} contiene ${Math.pow(2,32-bits)} direcciones totales y ${hosts} direcciones de host utilizables (cálculo IPv4 tradicional).`); }
  if (kind === "osi") return say(LAB_DETAILS.osi[value] || "Selecciona una capa.");
  if (kind === "equiv") return say(LAB_DETAILS.equiv[value] || "Selecciona una capa.");
  if (kind === "dhcp") return say("DHCP DORA: Discover (cliente busca servidor), Offer (servidor ofrece configuración), Request (cliente solicita la oferta), Acknowledge (servidor confirma la concesión).");
  if (kind === "encap") return say(value ? `Aplicación: ${value}\nTransporte: segmento TCP/UDP\nRed: paquete IP\nEnlace: trama\nFísica: bits transmitidos por el medio` : "Escribe primero un mensaje.");
  if (kind === "buenas") { const n=document.querySelectorAll(`#${id.replace(/-value$/,"")} input[type=checkbox]:checked`).length; return say(`Has seleccionado ${n} práctica(s) de seguridad. ${n>=5?"Buen nivel de aplicación de buenas prácticas.":"Puedes reforzar la seguridad aplicando más controles."}`); }
  if (kind === "rendimiento") { const n=Number(value); return say(value!=="" && Number.isFinite(n) && n>=0 ? `Latencia: ${n} ms. ${n<50?"Baja: respuesta ágil en muchos escenarios.":n<150?"Moderada: puede ser adecuada según la aplicación.":"Alta: puede afectar videollamadas, juegos y aplicaciones interactivas."}` : "Introduce una latencia válida en milisegundos."); }
  if (kind === "nat") return say(validIPv4(value) && (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(value)) ? `La dirección ${value} es privada. En una red con NAT, el router puede traducirla a una dirección pública al salir a internet.` : "Introduce una dirección IPv4 privada válida (10.x.x.x, 172.16–31.x.x o 192.168.x.x).");
  if (kind === "conectividad") return say(validIPv4(value) ? `Simulación de ping a ${value}: se envían solicitudes ICMP y se espera respuesta. Este ejercicio no realiza tráfico real de red.` : "Introduce una dirección IPv4 válida.");
  if (kind === "firewall") return say(`La acción seleccionada es «${value}». Una regla real debe definir también origen, destino, protocolo y puerto.`);
  if (kind === "hosting") return say(`Para este escenario, el tipo seleccionado es ${value}. Compara recursos, escalabilidad, soporte y costo antes de contratar.`);
  if (kind === "tipos") return say(value==="LAN"?"LAN: red local de alcance limitado, como una casa, oficina o laboratorio.":value==="WAN"?"WAN: conecta redes a grandes distancias.":"WLAN: red local inalámbrica que utiliza tecnologías como Wi-Fi.");
  if (kind === "dispositivos") return say(`${value}: ${value==="Switch"?"conecta dispositivos dentro de una misma red local.":value==="Router"?"interconecta redes y enruta paquetes.":value==="Punto de acceso"?"permite conectar dispositivos inalámbricos.":"interconecta la red del usuario con el servicio del proveedor."}`);
  if (kind === "medios") return say(`${value}: ${value==="UTP"?"medio cableado habitual en redes Ethernet locales.":value==="Fibra óptica"?"transmite datos mediante luz y es útil para largas distancias y altas capacidades.":"transmite datos mediante ondas de radio sin cable."}`);
  if (kind === "armar") return say(value==="correcto"?"Correcto: conecta ambos computadores al switch mediante cables Ethernet y configura direcciones IP de la misma subred.":"No es suficiente: necesitas un medio de conexión y una configuración IP compatible.");
  if (kind === "concep") return say(`${value}: ${value==="Confidencialidad"?"evita que personas no autorizadas accedan a la información.":value==="Integridad"?"protege la exactitud y evita modificaciones no autorizadas.":"procura que los sistemas y datos estén disponibles cuando se necesitan."}`);
  if (kind === "explorador" || kind === "casos") return say(value ? `Ejercicio: identifica los equipos que intervienen, el medio de conexión, el protocolo utilizado y el servicio que se comparte en «${value}».` : "Escribe un ejemplo para analizar.");
  return say("Actividad lista. Revisa el concepto y vuelve a intentarlo.");
}

function renderModules(list = MODULES) {
  const root = document.getElementById("modules");
  root.innerHTML = list.map((mod) => {
    const originalIndex = MODULES.indexOf(mod);
    const topics = mod.topics.map((topic, topicIndex) => {
      const labs = asArray(topic.lab).map(kind => renderLab(kind, originalIndex, topicIndex)).join("");
      return `<article class="topic"><h3>${escapeHTML(topic.t)}</h3><h4>¿Qué es?</h4><p>${escapeHTML(topic.what)}</p><h4>¿Por qué es importante?</h4><p>${escapeHTML(topic.why)}</p><h4>Ejemplo</h4><p>${escapeHTML(topic.ex)}</p>${labs}</article>`;
    }).join("");
    return `<section class="mod" data-module="${originalIndex}"><button type="button" class="module-toggle" aria-expanded="false"><span class="num">${String(originalIndex+1).padStart(2,"0")}</span><span class="mt"><strong>${escapeHTML(mod.title)}</strong><span>${escapeHTML(mod.sub)} · ${mod.topics.length} temas</span></span><span class="seen">Visto</span><span class="chev" aria-hidden="true">⌄</span></button><div class="panel"><div><div class="body"><p class="intro">${escapeHTML(mod.intro)}</p><div class="tools">${mod.tools.map(tool=>`<i>${escapeHTML(tool)}</i>`).join("")}</div>${topics}</div></div></div></section>`;
  }).join("");
  updateCount(list.length);
  updateStats();
}

function updateCount(count) {
  const el=document.getElementById("count");
  if(el) el.textContent=`${count} de ${MODULES.length} módulos`;
}
function updateStats() {
  const stats=document.getElementById("stats");
  if(!stats) return;
  const topics=MODULES.reduce((n,m)=>n+m.topics.length,0);
  const labs=MODULES.reduce((n,m)=>n+m.topics.reduce((k,t)=>k+asArray(t.lab).length,0),0);
  stats.innerHTML=`<li><b>${MODULES.length}</b>Módulos</li><li><b>${topics}</b>Temas</li><li><b>${labs}</b>Laboratorios</li>`;
}
function setModuleOpen(section, open) {
  section.classList.toggle("open",open);
  const btn=section.querySelector(".module-toggle");
  if(btn) btn.setAttribute("aria-expanded",String(open));
}
function filterModules(query) {
  const q=query.trim().toLocaleLowerCase("es");
  const filtered=MODULES.filter(m => !q || [m.title,m.sub,m.intro,...m.tools,...m.topics.flatMap(t=>[t.t,t.what,t.why,t.ex])].join(" ").toLocaleLowerCase("es").includes(q));
  renderModules(filtered);
  if(q) document.querySelectorAll(".mod").forEach(el=>setModuleOpen(el,true));
}
function initCanvas() {
  const canvas=document.getElementById("net");
  if(!canvas || !canvas.getContext) return;
  const ctx=canvas.getContext("2d");
  if(!ctx) return;
  let width=0,height=0,points=[];
  const resize=()=>{
    const rect=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,2);
    width=rect.width;height=rect.height;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    points=Array.from({length:Math.max(18,Math.floor(width/45))},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));
  };
  const draw=()=>{
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<points.length;i++){
      const p=points[i];p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;
      for(let j=i+1;j<points.length;j++){
        const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
        if(d<125){ctx.strokeStyle=`rgba(120,185,255,${(1-d/125)*.22})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
      }
      ctx.fillStyle="rgba(180,215,255,.65)";ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill();
    }
    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(draw);
  };
  resize();window.addEventListener("resize",resize,{passive:true});draw();
}

document.addEventListener("DOMContentLoaded", () => {
  renderModules();
  initCanvas();

  const modules=document.getElementById("modules");
  modules.addEventListener("click",event=>{
    const toggle=event.target.closest(".module-toggle");
    if(toggle){const section=toggle.closest(".mod");setModuleOpen(section,!section.classList.contains("open"));return;}
    const action=event.target.closest(".lab-action");
    if(action){runLab(action.dataset.kind,action.dataset.labId);return;}
    const step=event.target.closest("[data-step]");
    if(step){
      const parent=step.parentElement;
      parent.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===step));
      const out=parent.closest(".lab").querySelector(".out");
      const descriptions=["Discover: el cliente busca servidores DHCP disponibles.","Offer: el servidor ofrece una dirección IP y otros parámetros.","Request: el cliente solicita la oferta elegida.","Acknowledge: el servidor confirma la asignación."];
      out.textContent=descriptions[Number(step.dataset.step)];
    }
  });

  const search=document.getElementById("search");
  search.addEventListener("input",()=>filterModules(search.value));
  document.getElementById("toggleAll").addEventListener("click",()=>{
    const sections=[...document.querySelectorAll(".mod")];
    const shouldOpen=sections.some(s=>!s.classList.contains("open"));
    sections.forEach(s=>setModuleOpen(s,shouldOpen));
    document.getElementById("toggleAll").textContent=shouldOpen?"Contraer todos los módulos":"Expandir todos los módulos";
  });

  const topBtn=document.getElementById("topBtn");
  const progress=document.getElementById("progress");
  const updateScroll=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`;
    topBtn.style.display=window.scrollY>350?"block":"none";
  };
  window.addEventListener("scroll",updateScroll,{passive:true});
  updateScroll();
  topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
});
})();
