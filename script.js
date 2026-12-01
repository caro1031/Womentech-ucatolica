/* =========================================================
   WomenTech UCatólica - script compartido por todas las pantallas
   Contenido basado en el documento "WOMEN TECH UCATOLICA".
   ========================================================= */

// ---------- Íconos (trazos SVG reutilizados de los diseños) ----------
const ICONOS = {
  spark: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  talents: 'M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5',
  connect: 'M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.059 2.772m0 0a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z',
  labs: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
  core: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  lead: 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-6.75c-.621 0-1.125.504-1.125 1.125v3.375m9 0h-9M19.5 6.75h2.25A2.25 2.25 0 0124 9v.75a3 3 0 01-3 3h-1.5m-15-6H2.25A2.25 2.25 0 000 9v.75a3 3 0 003 3h1.5m15-6a3 3 0 00-3-3H7.5a3 3 0 00-3 3v4.5a7.5 7.5 0 0015 0V6.75z',
  check: 'M5 13l4 4L19 7',
  calendario: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
};

function icono(nombre, clases) {
  return '<svg class="' + clases + '" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="' + ICONOS[nombre] + '" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
}

// ---------- Datos de las seis rutas de formación ----------
const IMG = {
  spark: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2UVJdDMr2RT7_z3JXAMnV0xpKEUbHSbyKE619YrutplBGqMjU4Kryc2bWJD-_ADx0l7YRXj69BdjU2vIqArv-Gf-BZ0kKTglJ5M3hFCf6NyBNDWTlfdTi4_UGVAkITlUOEF92Ukk4P78QgqKZldDHblrVBLcSU8Ihkn2YYA1qMt2I7ZkuuI9gp94L0KRnC5N0bYMRzA9v6PPPMxe9yoqGbTSfRwXRiPrlACeovRfQJ3bd9oTJ3xq-fp5X4xb5L4ZUsPM',
  talents: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIdmaEEU8ugQRQlVWUJCM4vk77dh5UH27yVcf8zx-meilZnpXoODNPbTNW1cxTDDEHu7cLzHoxSLBOcShAT0jedHQAVKhrYWnNZgbGoUv0LKK6xzPYKfuEwQiG-Z8aOjpiwr1GjV394PqdiXjy9K2eOR1d7CMpvru8e5O4k5m0ALMI6FKc29nnlWWOSvsfeT48g_-HanR1dIkPqx6l_IxsS6xjQ5r_HsBJer_1FYnVSgePl5JCRM9ahQ',
  connect: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOFPma5EcqAlYaXiCn3FJBsmqKMggqOFirj3tTA5bkzP9DEaStNK4BfOICqRxPt5uige7-yWSyNU3PyZ9qCZhGAqHcKEajGmqjpcpFZpRiEaoGIiQgDqJJwczSO2Q3Np5Ozo1f2wZHZjQGyWNyS4EAQKpugKIVB1jgc3YHkaa6wV17aeZg_DBiDg2u4rOEio9_zSQ6LMtYaXjDbfHjocwjdN5p7tM_EAb41xxCGqqcvmRoYjjQknfTsg',
  labs: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0TL5cRjsMOeYGD0lg7OgxwAdwaGuyg8NuBJIbr21b9eNs6bgcKS_cz7-txrLSAR8WXZro6tuwFdoMMF1bCXn1AItftNb9lpn7guxJ6HDEnCTvh735GiNTsRnSliMiXqzHfsZY0Gu-ks9XrVYUkwQ4yhBENx9gpx0YPKRMnG7BtI5LKq20bIRTebEHQ2VpxEBhV6f6bdy3X7E_QU1WqN0TiBH9w9ke34mmrGgFrcawgi-r1J-Kz8aSvw',
  core: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxgI0jjSVQ5I0J9i8OznktdxRuO3qkTZqOnOIIha52jH7f0Un5uEg1zY_YVY8yPpoHWZ1Fq--HzOS4HeTP9_5Us_bNzSi-BVEank8QVPudEmrsEN6PcYdXkzTt9RQ1h0ZA0N-jJkOb3JLjXnzJ6qakR9sdQgVD9sgavWvEXewp9R0c-RCqYfQg0mcR20c0XwECSM2t5Woj7PKNxSnjHiUvuRgkQClfkmVA4wpK_0dYgW4r34KIqPFsjQ',
  lead: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA018HWZU1hIZi6_P8_JvQC_GoJ2-wnH6kvQCyBJRCbAdr03GfWMhtieQoWStNf5191O3LzIYsAIgt8egM3W17o9yvH0y9Sh6wwJV6QGVN6J5zTrtyx7gtx5r2g3CTPqTEHZSVLYlLgxb9-MTyOueV2LXTxhSgAppD-FdCLEkGkK7pxcTvS_sIfUvhokKDcyfbseD6iOEf4vQImk405ELhTxqLaiC0IHYCwXo5U68tqyLxbrDyXbGOSqQ'
};

const SEMESTRAL = '1 por cada semestre';

const RUTAS = [
  {
    id: 'spark', numero: '01', nombre: 'WTech Spark', color: '#1565C0', color2: '#4f3eb5',
    lema: 'Inspiración y referentes femeninos en STEAM.',
    descripcion: 'Encuentros híbridos o virtuales con mujeres líderes y destacadas en STEAM, quienes comparten su experiencia, trayectoria, retos superados y aprendizajes. Estos espacios buscan inspirar y conectar emocionalmente con nuevas generaciones, fomentando vocaciones y construyendo referentes reales.',
    actividades: [
      { titulo: 'Charla inaugural inspiradora', texto: 'Testimonio de una invitada destacada del ecosistema STEAM nacional o internacional, que inspire con su recorrido personal y profesional.', cantidad: SEMESTRAL },
      { titulo: 'Panel con egresadas de la universidad', texto: 'Mujeres egresadas de la Universidad Católica que actualmente se desempeñan en STEAM comparten sus trayectorias, retos y logros.', cantidad: SEMESTRAL },
      { titulo: 'Conversatorios temáticos', texto: 'Encuentros con mujeres invitadas que abordan temas emergentes, desafíos actuales y tendencias en ciencia, tecnología, ingeniería, artes y matemáticas.', cantidad: SEMESTRAL },
      { titulo: 'PreU STEAM para futuras estudiantes', texto: 'Sesión dirigida a estudiantes de últimos grados de colegio interesadas en carreras STEAM. Incluye charlas inspiradoras, experiencias de co-líderes, recorridos por laboratorios, muestras de proyectos y una presentación del programa WomenTech UCatólica.', cantidad: SEMESTRAL }
    ],
    resultados: [
      'Ampliar tu visión sobre las oportunidades en STEAM.',
      'Conocer referentes femeninos en tu área de interés.',
      'Fortalecer tu motivación y confianza.',
      'Iniciar tu conexión con la comunidad WomenTech.'
    ]
  },
  {
    id: 'talents', numero: '02', nombre: 'WTech Talents', color: '#283593', color2: '#5e35b1',
    lema: 'Desarrollo de habilidades técnicas y socioemocionales.',
    descripcion: 'Ruta enfocada en el desarrollo integral de habilidades socioemocionales y técnicas. Se implementarán talleres, mentorías y recursos formativos para fortalecer competencias como liderazgo, comunicación, pensamiento crítico y creatividad, junto con acceso a oportunidades de formación técnica complementaria que preparen a las participantes para el entorno profesional.',
    actividades: [
      { titulo: 'Sesiones con aliados', texto: 'Talleres facilitados por organizaciones aliadas como Women in Tech Colombia, Women IT y Women in Engineering, entre otras, enfocados en habilidades socioemocionales, liderazgo, emprendimiento, gestión de la innovación y proyección profesional.', cantidad: SEMESTRAL },
      { titulo: 'Ruta de aprendizaje en habilidades técnicas', texto: 'Acceso a cursos y certificaciones ofrecidos por aliados tecnológicos de la universidad.', cantidad: '' }
    ],
    resultados: [
      'Fortalecer tu liderazgo, comunicación, pensamiento crítico y creatividad.',
      'Acceder a cursos y certificaciones técnicas complementarias.',
      'Aprender de organizaciones que impulsan a las mujeres en STEAM.',
      'Prepararte para el entorno profesional.'
    ]
  },
  {
    id: 'connect', numero: '03', nombre: 'WTech Connect', color: '#8E24AA', color2: '#c2185b',
    lema: 'Networking, mentorías y conexiones profesionales.',
    descripcion: 'Sesiones de networking donde las participantes conocen a mujeres que ya ejercen en el campo profesional STEAM, ampliando su red, fortaleciendo vínculos y encontrando posibles mentoras y redes para su transición al mundo laboral.',
    actividades: [
      { titulo: 'Encuentro entre egresadas y estudiantes', texto: 'Espacio de diálogo donde egresadas comparten cómo el desarrollo de habilidades personales y técnicas impactó su trayectoria profesional en STEAM.', cantidad: SEMESTRAL },
      { titulo: 'Networking interuniversitario', texto: 'Encuentros con mujeres líderes en STEAM de distintas instituciones, sectores y organizaciones aliadas del programa.', cantidad: SEMESTRAL },
      { titulo: 'Ferias de empleo con empresas aliadas', texto: 'Espacios institucionales para presentar oportunidades de prácticas, empleos y vinculación profesional con empresas y entidades asociadas.', cantidad: SEMESTRAL }
    ],
    resultados: [
      'Ampliar tu red de contactos profesionales en STEAM.',
      'Encontrar posibles mentoras y redes de apoyo.',
      'Conocer oportunidades de prácticas y empleo.',
      'Facilitar tu transición al mundo laboral.'
    ]
  },
  {
    id: 'labs', numero: '04', nombre: 'WTech Labs', color: '#C2185B', color2: '#8E24AA',
    lema: 'Innovación, investigación y desarrollo de proyectos.',
    descripcion: 'Espacios formativos donde las participantes adquieren herramientas para estructurar ideas de proyectos, fortaleciendo habilidades como la creatividad, la gestión de la innovación, el pensamiento estratégico, la investigación y la planificación.',
    actividades: [
      { titulo: 'Hackathon WomenTech UCatólica', texto: 'Evento donde las participantes, organizadas en equipos, desarrollan ideas o soluciones a retos técnicos o sociales en STEAM.', cantidad: SEMESTRAL },
      { titulo: 'Conexión con semilleros de investigación', texto: 'Vinculación activa con semilleros de investigación de la universidad o de redes externas (como IEEE), para fortalecer capacidades investigativas y aumentar la participación femenina en líneas estratégicas de desarrollo científico y tecnológico.', cantidad: '' },
      { titulo: 'Talleres para el desarrollo de proyectos y emprendimiento', texto: 'Herramientas para la gestión de la innovación, pensamiento estratégico, diseño centrado en el usuario, planificación estructurada y comunicación efectiva de propuestas con propósito.', cantidad: SEMESTRAL },
      { titulo: 'Preparación de proyectos para convocatorias', texto: 'Acompañamiento para preparar proyectos y presentarlos a convocatorias nacionales e internacionales.', cantidad: '' }
    ],
    resultados: [
      'Estructurar ideas de proyecto con enfoque profesional o emprendedor.',
      'Fortalecer tu creatividad, pensamiento estratégico e investigación.',
      'Vincularte con semilleros de investigación.',
      'Preparar propuestas para convocatorias nacionales e internacionales.'
    ]
  },
  {
    id: 'core', numero: '05', nombre: 'WTech Core', color: '#D81B60', color2: '#5e35b1',
    lema: 'Empleabilidad, portafolio y preparación profesional.',
    descripcion: 'Formación en portafolio profesional, entrevistas, hoja de vida, modelos de negocio y preparación para oportunidades nacionales e internacionales.',
    actividades: [
      { titulo: 'Taller sobre portafolio profesional', texto: 'Espacio formativo para aprender a construir un portafolio estratégico, destacando competencias, logros y proyección profesional.', cantidad: SEMESTRAL },
      { titulo: 'Talleres y conferencias de fortalecimiento profesional', texto: 'Actividades sobre empleabilidad, entrevistas, hoja de vida, movilidad académica, marca personal o modelos de negocio.', cantidad: SEMESTRAL },
      { titulo: 'Conferencias con egresadas en el exterior', texto: 'Egresadas que trabajan internacionalmente comparten su experiencia de inserción laboral, retos y aprendizajes.', cantidad: SEMESTRAL }
    ],
    resultados: [
      'Construir un portafolio profesional estratégico.',
      'Mejorar tu hoja de vida y tu preparación para entrevistas.',
      'Fortalecer tu marca personal.',
      'Prepararte para oportunidades nacionales e internacionales.'
    ]
  },
  {
    id: 'lead', numero: '06', nombre: 'WTech Lead', color: '#5E35B1', color2: '#1565C0',
    lema: 'Formación en liderazgo y continuidad de la comunidad.',
    descripcion: 'Ruta de formación para las co-líderes del programa. Incluye talleres en liderazgo, reconocimientos a su gestión, conexión entre pares y transferencia de conocimiento. Cada líder acompaña a su sucesora para asegurar la continuidad y sostenibilidad de la comunidad.',
    actividades: [
      { titulo: 'Formación exclusiva para co-líderes (certificable)', texto: 'Sesión enfocada en liderazgo estudiantil, vocería institucional, toma de decisiones, resolución de conflictos y planificación estratégica.', cantidad: SEMESTRAL },
      { titulo: 'Espacios de intercambio entre pares', texto: 'Encuentros donde líderes de distintas facultades o universidades comparten experiencias, metodologías, herramientas de gestión y aprendizajes clave.', cantidad: SEMESTRAL }
    ],
    resultados: [
      'Fortalecer tu liderazgo, vocería y toma de decisiones.',
      'Obtener una formación certificable como co-líder.',
      'Intercambiar experiencias con líderes de otras facultades y universidades.',
      'Acompañar a tu sucesora y dar continuidad a la comunidad.'
    ]
  }
];

function buscarRuta(id) {
  return RUTAS.find(function (r) { return r.id === id; });
}

function parametro(nombre) {
  return new URLSearchParams(window.location.search).get(nombre);
}

// ---------- Menú móvil ----------
function iniciarMenuMovil() {
  const boton = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('menu-movil');
  if (!boton || !menu) return;
  boton.addEventListener('click', function () {
    const abierto = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', String(!abierto));
    boton.setAttribute('aria-label', abierto ? 'Abrir menú' : 'Cerrar menú');
    menu.classList.toggle('hidden', abierto);
  });
}

// ---------- Pantalla de detalle de ruta ----------
function renderDetalle() {
  const contenedor = document.getElementById('detalle-ruta');
  if (!contenedor) return;

  const ruta = buscarRuta(parametro('ruta')) || RUTAS[0];
  const indice = RUTAS.indexOf(ruta);
  const anterior = RUTAS[(indice - 1 + RUTAS.length) % RUTAS.length];
  const siguiente = RUTAS[(indice + 1) % RUTAS.length];

  document.title = ruta.nombre + ' - WomenTech UCatólica';
  document.getElementById('detalle-hero').style.background =
    'linear-gradient(108deg, ' + ruta.color + ' 0%, ' + ruta.color2 + ' 100%)';
  document.getElementById('detalle-icono').innerHTML = icono(ruta.id, 'w-full h-full text-white');
  document.getElementById('detalle-numero').textContent = 'Ruta ' + ruta.numero;
  document.getElementById('detalle-titulo').textContent = ruta.nombre;
  document.getElementById('detalle-lema').textContent = ruta.lema;
  document.getElementById('detalle-descripcion').textContent = ruta.descripcion;
  const img = document.getElementById('detalle-imagen');
  img.src = IMG[ruta.id];
  img.alt = 'Participantes de la ruta ' + ruta.nombre;

  document.getElementById('detalle-actividades').innerHTML = ruta.actividades.map(function (a) {
    return '<li class="flex items-start gap-4">' +
      '<div class="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white" style="background:' + ruta.color + '">' +
      icono(ruta.id, 'w-6 h-6') + '</div>' +
      '<div><h3 class="text-base sm:text-lg font-bold text-[#111638] leading-snug">' + a.titulo + '</h3>' +
      '<p class="text-sm text-slate-600 leading-relaxed mt-1">' + a.texto + '</p>' +
      (a.cantidad ? '<span class="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#eeeaff] text-[#4828b8]">' +
        icono('calendario', 'w-3.5 h-3.5') + a.cantidad + '</span>' : '') +
      '</div></li>';
  }).join('');

  document.getElementById('detalle-resultados').innerHTML = ruta.resultados.map(function (r) {
    return '<li class="flex items-center gap-4">' +
      '<div class="w-10 h-10 rounded-full bg-[#efeaff] border border-[#d8d0fb] flex items-center justify-center shrink-0 text-[#5a39cb]">' +
      icono('check', 'w-5 h-5') + '</div>' +
      '<span class="text-base font-medium text-[#242b50] leading-snug">' + r + '</span></li>';
  }).join('');

  document.getElementById('detalle-inscribirme').href = 'pantalla_inscripcion.html?ruta=' + ruta.id;

  const prev = document.getElementById('detalle-anterior');
  prev.href = 'pantalla_detalle.html?ruta=' + anterior.id;
  prev.querySelector('[data-nombre]').textContent = anterior.nombre;
  const next = document.getElementById('detalle-siguiente');
  next.href = 'pantalla_detalle.html?ruta=' + siguiente.id;
  next.querySelector('[data-nombre]').textContent = siguiente.nombre;
}

// ---------- Pantalla de actividades ----------
function renderActividades() {
  const lista = document.getElementById('lista-actividades');
  if (!lista) return;
  const filtros = document.getElementById('filtros-actividades');

  const totalSemestrales = RUTAS.reduce(function (n, r) {
    return n + r.actividades.filter(function (a) { return a.cantidad; }).length;
  }, 0);
  const total = document.getElementById('total-semestrales');
  if (total) total.textContent = totalSemestrales;

  filtros.innerHTML = '<button type="button" data-filtro="todas" class="filtro px-4 py-2 rounded-full text-sm font-semibold border transition-colors">Todas</button>' +
    RUTAS.map(function (r) {
      return '<button type="button" data-filtro="' + r.id + '" class="filtro px-4 py-2 rounded-full text-sm font-semibold border transition-colors">' + r.nombre + '</button>';
    }).join('');

  lista.innerHTML = RUTAS.map(function (r) {
    return '<section data-ruta="' + r.id + '" id="actividades-' + r.id + '" class="scroll-mt-28">' +
      '<div class="flex flex-wrap items-center gap-4 mb-6">' +
      '<div class="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0" style="background:' + r.color + '">' + icono(r.id, 'w-7 h-7') + '</div>' +
      '<div><h2 class="text-2xl font-extrabold text-[#091026]">' + r.nombre + '</h2>' +
      '<p class="text-sm text-slate-500">' + r.lema + '</p></div>' +
      '<a href="pantalla_detalle.html?ruta=' + r.id + '" class="sm:ml-auto text-sm font-semibold text-[#ec1d6c] hover:underline">Ver ruta completa →</a>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' +
      r.actividades.map(function (a) {
        return '<article class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow border-l-4" style="border-left-color:' + r.color + '">' +
          '<h3 class="text-lg font-bold text-[#091026] mb-2">' + a.titulo + '</h3>' +
          '<p class="text-sm text-slate-600 leading-relaxed">' + a.texto + '</p>' +
          '<p class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">' +
          icono('calendario', 'w-3.5 h-3.5') + (a.cantidad || 'Durante todo el año') + '</p>' +
          '</article>';
      }).join('') +
      '</div></section>';
  }).join('');

  function aplicarFiltro(id) {
    filtros.querySelectorAll('.filtro').forEach(function (b) {
      const activo = b.dataset.filtro === id;
      b.setAttribute('aria-pressed', String(activo));
      b.classList.toggle('bg-[#ec1d6c]', activo);
      b.classList.toggle('text-white', activo);
      b.classList.toggle('border-[#ec1d6c]', activo);
      b.classList.toggle('bg-white', !activo);
      b.classList.toggle('text-slate-700', !activo);
      b.classList.toggle('border-slate-200', !activo);
    });
    lista.querySelectorAll('[data-ruta]').forEach(function (s) {
      const oculta = id !== 'todas' && s.dataset.ruta !== id;
      s.classList.toggle('hidden', oculta);
      if (!oculta) reiniciarAnimacion(s, 'reaparecer');
    });
  }

  filtros.addEventListener('click', function (e) {
    const boton = e.target.closest('[data-filtro]');
    if (!boton) return;
    aplicarFiltro(boton.dataset.filtro);
    const url = new URL(window.location.href);
    if (boton.dataset.filtro === 'todas') url.searchParams.delete('ruta');
    else url.searchParams.set('ruta', boton.dataset.filtro);
    history.replaceState(null, '', url);
  });

  aplicarFiltro(buscarRuta(parametro('ruta')) ? parametro('ruta') : 'todas');
}

// ---------- Formulario de inscripción ----------
// Las respuestas se envían al Google Form "WomenTech Registros".
// Si se cambia el formulario, actualizar la URL y los códigos entry.*: se obtienen
// en Google Forms con ⋮ > "Obtener vínculo prellenado" (cada pregunta aparece
// en el vínculo como entry.NÚMERO=valor).
const GOOGLE_FORM = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLScrts-zeNpFvddjm3H2IyyAq9F0prxm21o53jJmvrgLH40rxA/formResponse',
  campos: {
    nombre: 'entry.1485953118',
    correo: 'entry.1875862099',
    perfil: 'entry.27644506',
    programa: 'entry.1890424282',
    ruta: 'entry.906089821',
    autorizacion: 'entry.1542243545'
  }
};

function textoOpcion(select) {
  const opcion = select.options[select.selectedIndex];
  return opcion ? opcion.textContent.trim() : '';
}

function enviarAGoogleForms(form) {
  const ruta = buscarRuta(form.ruta.value);
  const valores = {
    nombre: form.nombre.value.trim(),
    correo: form.correo.value.trim(),
    perfil: textoOpcion(form.perfil),
    programa: textoOpcion(form.programa),
    ruta: ruta ? ruta.nombre : textoOpcion(form.ruta),
    autorizacion: 'Sí autoriza (' + new Date().toLocaleString('es-CO') + ')'
  };
  const cuerpo = new URLSearchParams();
  Object.keys(GOOGLE_FORM.campos).forEach(function (clave) {
    cuerpo.append(GOOGLE_FORM.campos[clave], valores[clave]);
  });
  // Google no permite leer la respuesta desde otra página (modo no-cors):
  // la promesa solo falla si no hay conexión.
  return fetch(GOOGLE_FORM.url, { method: 'POST', mode: 'no-cors', body: cuerpo });
}

function iniciarInscripcion() {
  const form = document.getElementById('form-inscripcion');
  if (!form) return;

  const select = form.querySelector('#ruta');
  select.innerHTML = '<option disabled selected value="">Selecciona una ruta</option>' +
    RUTAS.map(function (r) { return '<option value="' + r.id + '">' + r.nombre + ' — ' + r.lema + '</option>'; }).join('') +
    '<option value="no-se">Aún no lo sé, quiero orientación</option>';
  const preseleccion = buscarRuta(parametro('ruta'));
  if (preseleccion) select.value = preseleccion.id;

  const error = document.getElementById('form-error');
  const exito = document.getElementById('form-exito');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    error.classList.add('hidden');
    if (!form.checkValidity()) {
      const primero = form.querySelector(':invalid');
      const etiqueta = form.querySelector('label[for="' + primero.id + '"]');
      error.textContent = primero.type === 'checkbox'
        ? 'Debes autorizar el tratamiento de tus datos para continuar.'
        : 'Revisa el campo "' + (etiqueta ? etiqueta.textContent.trim() : primero.name) + '": ' + primero.validationMessage;
      error.classList.remove('hidden');
      reiniciarAnimacion(error, 'sacudir');
      primero.focus();
      return;
    }
    const datos = Object.fromEntries(new FormData(form).entries());
    datos.fecha = new Date().toISOString();
    // Copia de respaldo en el navegador por si el envío falla.
    const guardadas = JSON.parse(localStorage.getItem('wtech-inscripciones') || '[]');
    guardadas.push(datos);
    localStorage.setItem('wtech-inscripciones', JSON.stringify(guardadas));

    const boton = form.querySelector('button[type="submit"]');
    const textoBoton = boton.querySelector('span');
    boton.disabled = true;
    boton.classList.add('opacity-70', 'cursor-wait');
    textoBoton.textContent = 'Enviando…';

    enviarAGoogleForms(form).then(function () {
      const ruta = buscarRuta(datos.ruta);
      document.getElementById('exito-nombre').textContent = datos.nombre.trim().split(' ')[0];
      document.getElementById('exito-ruta').textContent = ruta ? ruta.nombre : 'la ruta que mejor se adapte a ti';
      form.classList.add('hidden');
      exito.classList.remove('hidden');
      exito.focus();
    }).catch(function () {
      error.textContent = 'No pudimos enviar tu inscripción. Revisa tu conexión a internet e inténtalo de nuevo.';
      error.classList.remove('hidden');
      reiniciarAnimacion(error, 'sacudir');
    }).finally(function () {
      boton.disabled = false;
      boton.classList.remove('opacity-70', 'cursor-wait');
      textoBoton.textContent = 'Enviar inscripción';
    });
  });

  document.getElementById('nueva-inscripcion').addEventListener('click', function () {
    form.reset();
    exito.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

// ---------- Año del pie de página ----------
function actualizarAnio() {
  document.querySelectorAll('[data-anio]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

// =========================================================
//   ANIMACIONES (estilos en animaciones.css)
// =========================================================
const REDUCIR_MOVIMIENTO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Elementos que aparecen al hacer scroll. Se recorren en orden del documento
// y se omite todo lo que ya está dentro de un elemento animado, para no
// animar dos veces lo mismo.
const SELECTOR_REVELAR = [
  'h1', 'h2', 'p', 'blockquote', 'img', 'form',
  '.grid > *', 'ul > li', 'article', '[data-purpose="highlight-quote-card"]',
  'a.rounded-full', 'nav[aria-label="Otras rutas"] > a'
].join(',');

function iniciarRevelado() {
  if (REDUCIR_MOVIMIENTO || !('IntersectionObserver' in window)) return;

  const marcados = [];
  document.querySelectorAll(SELECTOR_REVELAR).forEach(function (el) {
    if (el.closest('header, footer, #menu-movil, #form-exito')) return;
    if (el.parentElement && el.parentElement.closest('.rv')) return;
    if (el.classList.contains('absolute')) return;
    // Columnas de maquetación (no tarjetas): se animan sus partes por separado.
    if (el.matches('.grid > *') && el.tagName !== 'ARTICLE' && el.querySelector('h1, h2, .grid')) return;
    el.classList.add('rv');
    if (el.tagName === 'IMG') el.classList.add('rv-img');
    marcados.push(el);
  });

  // Escalonado: cada hermano animado entra un poco después del anterior.
  marcados.forEach(function (el) {
    let orden = 0;
    let previo = el.previousElementSibling;
    while (previo) {
      if (previo.classList.contains('rv')) orden++;
      previo = previo.previousElementSibling;
    }
    el.style.setProperty('--rv-delay', Math.min(orden * 90, 450) + 'ms');
  });

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      observador.unobserve(el);
      el.classList.add('rv-in');
      // Al terminar se quitan las clases para devolverle al elemento sus
      // transiciones y efectos hover originales.
      setTimeout(function () {
        el.classList.remove('rv', 'rv-in', 'rv-img');
        el.style.removeProperty('--rv-delay');
      }, 1300);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  marcados.forEach(function (el) { observador.observe(el); });
}

// Números que cuentan desde 0 cuando aparecen en pantalla.
function iniciarContadores() {
  const elementos = document.querySelectorAll('[data-contar]');
  if (!elementos.length) return;
  if (REDUCIR_MOVIMIENTO || !('IntersectionObserver' in window)) return;

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      observador.unobserve(el);
      const final = parseInt(el.textContent, 10);
      if (isNaN(final)) return;
      const duracion = 1400;
      const inicio = performance.now();
      function paso(ahora) {
        const t = Math.min((ahora - inicio) / duracion, 1);
        const suavizado = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(final * suavizado);
        if (t < 1) requestAnimationFrame(paso);
      }
      el.textContent = '0';
      requestAnimationFrame(paso);
    });
  }, { threshold: 0.6 });

  elementos.forEach(function (el) { observador.observe(el); });
}

// Encabezado compacto con sombra y barra de progreso de lectura.
function iniciarEncabezado() {
  const header = document.querySelector('[data-purpose="site-navigation-header"]');
  if (!header) return;
  const barra = document.createElement('div');
  barra.className = 'barra-progreso';
  barra.setAttribute('aria-hidden', 'true');
  header.appendChild(barra);

  const volver = document.createElement('button');
  volver.type = 'button';
  volver.className = 'volver-arriba';
  volver.setAttribute('aria-label', 'Volver arriba');
  volver.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  volver.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: REDUCIR_MOVIMIENTO ? 'auto' : 'smooth' });
  });
  document.body.appendChild(volver);

  let pendiente = false;
  function actualizar() {
    pendiente = false;
    const y = window.scrollY;
    const alto = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('con-scroll', y > 10);
    barra.style.transform = 'scaleX(' + (alto > 0 ? Math.min(y / alto, 1) : 0) + ')';
    volver.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  }, { passive: true });
  actualizar();
}

// Brillo y flecha animada en los botones principales.
function iniciarBotones() {
  document.querySelectorAll('a.rounded-full, button.rounded-full, button[type="submit"]').forEach(function (b) {
    if (/\b(w-8|w-10|w-11)\b/.test(b.className)) return; // botones redondos de solo ícono
    if (!/\bbg-/.test(b.className)) return;               // solo botones con fondo
    b.classList.add('btn-brillo');
  });
}

// Desvanecido al pasar de una pantalla a otra.
function iniciarTransiciones() {
  document.addEventListener('click', function (e) {
    const enlace = e.target.closest('a[href]');
    if (!enlace || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (enlace.target === '_blank' || enlace.hasAttribute('download')) return;
    const destino = new URL(enlace.href, window.location.href);
    if (destino.origin !== window.location.origin) return;
    // Enlaces a otra sección de la misma página: solo scroll.
    if (destino.pathname === window.location.pathname && destino.search === window.location.search) return;
    if (REDUCIR_MOVIMIENTO) return;
    e.preventDefault();
    document.body.classList.add('saliendo');
    setTimeout(function () { window.location.href = destino.href; }, 200);
  });

  // Al volver con el botón "atrás" el navegador puede restaurar la página oculta.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      document.body.classList.remove('saliendo');
      document.body.classList.add('cargada');
    }
  });
}

function reiniciarAnimacion(el, clase) {
  el.classList.remove(clase);
  void el.offsetWidth; // fuerza al navegador a reiniciar la animación
  el.classList.add(clase);
}

document.addEventListener('DOMContentLoaded', function () {
  iniciarMenuMovil();
  renderDetalle();
  renderActividades();
  iniciarInscripcion();
  actualizarAnio();

  iniciarBotones();
  iniciarRevelado();
  iniciarContadores();
  iniciarEncabezado();
  iniciarTransiciones();
  requestAnimationFrame(function () { document.body.classList.add('cargada'); });
});
