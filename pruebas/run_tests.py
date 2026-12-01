"""Ejecuta los casos de prueba automatizados de WomenTech UCatólica.

Uso: python run_tests.py <carpeta_del_sitio> <salida.json> [edge|chrome|firefox ...]
Los envíos a Google Forms se interceptan (no llegan al formulario real),
salvo que se indique lo contrario en el caso.
"""
import sys, json, time, pathlib, re, traceback
from urllib.parse import parse_qs
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(sys.argv[1]).resolve()
OUT = pathlib.Path(sys.argv[2])
BROWSERS = sys.argv[3:] or ["edge"]
BASE = ROOT.as_uri() + "/"
PAGES = ["pantalla_inicio.html", "pantalla_quienessomos.html", "pantalla_rutasdeformacion.html",
         "pantalla_actividades.html", "pantalla_detalle.html", "pantalla_inscripcion.html"]
RUTAS = [("spark", "WTech Spark", 4), ("talents", "WTech Talents", 2), ("connect", "WTech Connect", 3),
         ("labs", "WTech Labs", 4), ("core", "WTech Core", 3), ("lead", "WTech Lead", 2)]
IGNORE = "should not be used in production"

TESTS = {}


def test(tid):
    def deco(fn):
        TESTS[tid] = fn
        return fn
    return deco


class Ctx:
    def __init__(self, browser):
        self.browser = browser
        self.new()

    def new(self, **kw):
        opts = {"viewport": {"width": 1366, "height": 900}}
        opts.update(kw)
        self.context = self.browser.new_context(**opts)
        self.page = self.context.new_page()
        self.errors = []
        self.sent = []
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.on("console", lambda m: m.type == "error" and IGNORE not in m.text and self.errors.append(m.text))

        def fake_google(route):
            self.sent.append(route.request.post_data)
            route.fulfill(status=200, body="")
        self.page.route("**/formResponse*", fake_google)
        return self.page

    def go(self, url, wait=450):
        self.page.goto(BASE + url, wait_until="load")
        self.page.wait_for_timeout(wait)
        return self.page

    def close(self):
        self.context.close()


def name(url):
    return url.split("/")[-1]


# ---------------- Navegación ----------------
@test("NAV-01")
def _(c):
    c.go("index.html", 800)
    u = name(c.page.url)
    return u == "pantalla_inicio.html", f"index.html redirigió a {u}"


@test("NAV-02")
def _(c):
    esperado = {"Inicio": "pantalla_inicio.html", "Quiénes somos": "pantalla_quienessomos.html",
                "Rutas de formación": "pantalla_rutasdeformacion.html", "Actividades": "pantalla_actividades.html",
                "Aliados": "pantalla_quienessomos.html#aliados"}
    malos = []
    for texto, destino in esperado.items():
        c.go("pantalla_rutasdeformacion.html" if texto == "Inicio" else "pantalla_inicio.html")
        c.page.click(f"nav[aria-label='Navegación principal'] >> text={texto}")
        c.page.wait_for_url("**/" + destino.split("#")[0] + "*", timeout=5000)
        if name(c.page.url) != destino:
            malos.append(f"{texto}->{name(c.page.url)}")
    return not malos, "Los 5 enlaces llevan a su destino" if not malos else "Fallan: " + ", ".join(malos)


@test("NAV-03")
def _(c):
    esperado = {"pantalla_inicio.html": "Inicio", "pantalla_quienessomos.html": "Quiénes somos",
                "pantalla_rutasdeformacion.html": "Rutas de formación", "pantalla_detalle.html": "Rutas de formación",
                "pantalla_actividades.html": "Actividades"}
    obs = []
    ok = True
    for p, txt in esperado.items():
        c.go(p, 200)
        act = c.page.locator("nav[aria-label='Navegación principal'] [aria-current=page]").all_text_contents()
        obs.append(f"{p.replace('pantalla_', '').replace('.html', '')}: {act}")
        ok &= act == [txt]
    return ok, "; ".join(obs)


@test("NAV-04")
def _(c):
    c.go("pantalla_quienessomos.html")
    c.page.click("header a:has-text('Inscríbete'):visible")
    c.page.wait_for_url("**/pantalla_inscripcion.html", timeout=5000)
    return True, "Abre pantalla_inscripcion.html"


@test("NAV-05")
def _(c):
    c.go("pantalla_actividades.html")
    c.page.click("header a[aria-label='WomenTech UCatólica - Inicio']")
    c.page.wait_for_url("**/pantalla_inicio.html", timeout=5000)
    return True, "El logo abre pantalla_inicio.html"


@test("NAV-06")
def _(c):
    c.go("pantalla_inicio.html")
    links = c.page.locator("footer nav a").evaluate_all("as => as.map(a => a.getAttribute('href'))")
    malos = [h for h in links if not (ROOT / h.split("#")[0]).exists()]
    return len(links) == 6 and not malos, f"{len(links)} enlaces en el pie; rotos: {malos or 'ninguno'}"


@test("NAV-07")
def _(c):
    rotos, total = [], 0
    for p in PAGES + ["index.html"]:
        html = (ROOT / p).read_text(encoding="utf-8")
        for h in re.findall(r'href="([^"]+)"', html):
            if h.startswith(("http", "data:", "mailto", "#")):
                continue
            total += 1
            ruta, _, frag = h.partition("#")
            archivo = ROOT / ruta.split("?")[0]
            if not archivo.exists():
                rotos.append(f"{p}: {h}")
            elif frag and f'id="{frag}"' not in archivo.read_text(encoding="utf-8"):
                rotos.append(f"{p}: {h} (ancla)")
    return not rotos, f"{total} enlaces internos revisados; rotos: {rotos or 'ninguno'}"


@test("NAV-08")
def _(c):
    c.go("pantalla_inicio.html")
    c.page.click("nav[aria-label='Navegación principal'] >> text=Actividades")
    c.page.wait_for_url("**/pantalla_actividades.html")
    c.page.wait_for_timeout(400)
    c.page.go_back()
    c.page.wait_for_timeout(900)
    op = c.page.evaluate("getComputedStyle(document.body).opacity")
    return name(c.page.url) == "pantalla_inicio.html" and op == "1", f"Volvió a {name(c.page.url)}, opacidad del contenido = {op}"


@test("NAV-09")
def _(c):
    c.go("pantalla_inicio.html")
    c.page.click("nav[aria-label='Navegación principal'] >> text=Aliados")
    c.page.wait_for_url("**/pantalla_quienessomos.html#aliados")
    c.page.wait_for_timeout(1200)
    top = c.page.evaluate("document.getElementById('aliados').getBoundingClientRect().top")
    return abs(top) < 200, f"La sección Aliados quedó a {round(top)} px del borde superior"


# ---------------- Contenido ----------------
@test("CON-01")
def _(c):
    c.go("pantalla_inicio.html")
    t = c.page.text_content("body")
    ok = all(s in t for s in ["al menos 12 co-líderes", "al menos 50 participantes", "mínimo 50 estudiantes"])
    viejo = any(s in t for s in ["30 participantes", "90 estudiantes"])
    return ok and not viejo, "Metas 12 / 50 / 50 presentes; valores antiguos (30, 90) " + ("presentes" if viejo else "ausentes")


@test("CON-02")
def _(c):
    c.go("pantalla_quienessomos.html")
    general = "Fortalecer el liderazgo, la formación integral" in c.page.text_content("#objetivos")
    n = c.page.locator("#objetivos article").count()
    return general and n == 4, f"Objetivo general: {'sí' if general else 'no'}; objetivos específicos: {n}"


@test("CON-03")
def _(c):
    c.go("pantalla_quienessomos.html")
    nombres = [x.strip() for x in c.page.locator("#aliados li p.font-bold").all_text_contents()]
    return len(nombres) == 6, f"{len(nombres)} aliados: {', '.join(nombres)}"


@test("CON-04")
def _(c):
    obs, ok = [], True
    for p in ["pantalla_inicio.html", "pantalla_rutasdeformacion.html"]:
        c.go(p, 200)
        t = c.page.text_content("main" if p != "pantalla_inicio.html" else "#rutas")
        t = re.sub(r"\s+", " ", t)
        faltan = [n for _, n, _ in RUTAS if n.replace("WTech ", "") not in t]
        ok &= not faltan
        obs.append(f"{p}: faltan {faltan or 'ninguna'}")
    return ok, "; ".join(obs)


@test("CON-05")
def _(c):
    sin = []
    for p in PAGES:
        c.go(p, 150)
        if "Solangie Paola Garavito" not in c.page.text_content("footer"):
            sin.append(p)
    return not sin, "Coordinación visible en el pie de las 6 pantallas" if not sin else f"Falta en {sin}"


# ---------------- Rutas / detalle ----------------
@test("RUT-01")
def _(c):
    malos = []
    for rid, nombre, _ in RUTAS:
        c.go("pantalla_inicio.html", 300)
        h = c.page.locator(f"#rutas h3:has-text('{nombre.split()[1]}')")
        h.scroll_into_view_if_needed()
        c.page.wait_for_timeout(1300)
        bb = h.bounding_box()
        c.page.mouse.click(bb["x"] + 10, bb["y"] + 10)
        c.page.wait_for_url("**/pantalla_detalle.html?ruta=*", timeout=5000)
        c.page.wait_for_timeout(300)
        if c.page.text_content("#detalle-titulo") != nombre:
            malos.append(nombre)
    return not malos, "Las 6 tarjetas del inicio abren su detalle" if not malos else f"Fallan: {malos}"


@test("RUT-02")
def _(c):
    malos = []
    for rid, nombre, _ in RUTAS:
        c.go("pantalla_rutasdeformacion.html", 300)
        c.page.click(f"a[aria-label='Ver detalles de {nombre}']")
        c.page.wait_for_url(f"**/pantalla_detalle.html?ruta={rid}", timeout=5000)
        c.page.wait_for_timeout(300)
        if c.page.text_content("#detalle-titulo") != nombre:
            malos.append(nombre)
    return not malos, "Las 6 tarjetas de Rutas de formación abren su detalle" if not malos else f"Fallan: {malos}"


@test("RUT-03")
def _(c):
    obs, ok = [], True
    for rid, nombre, nact in RUTAS:
        c.go(f"pantalla_detalle.html?ruta={rid}", 200)
        a = c.page.locator("#detalle-actividades li").count()
        r = c.page.locator("#detalle-resultados li").count()
        lema = c.page.text_content("#detalle-lema").strip()
        desc = c.page.text_content("#detalle-descripcion").strip()
        img = c.page.evaluate("document.getElementById('detalle-imagen').naturalWidth")
        good = a == nact and r == 4 and lema and len(desc) > 50 and img > 1
        ok &= bool(good)
        obs.append(f"{nombre}: {a} actividades, {r} resultados, imagen {'ok' if img > 1 else 'no carga'}")
    return ok, "; ".join(obs)


@test("RUT-04")
def _(c):
    c.go("pantalla_detalle.html", 200)
    t = c.page.text_content("#detalle-titulo")
    return t == "WTech Spark", f"Sin parámetro muestra: {t}"


@test("RUT-05")
def _(c):
    c.go("pantalla_detalle.html?ruta=xyz", 200)
    t = c.page.text_content("#detalle-titulo")
    return t == "WTech Spark" and not c.errors, f"Con ?ruta=xyz muestra: {t}; errores JS: {len(c.errors)}"


@test("RUT-06")
def _(c):
    c.go("pantalla_detalle.html?ruta=lead", 200)
    sig = c.page.text_content("#detalle-siguiente [data-nombre]")
    c.go("pantalla_detalle.html?ruta=spark", 200)
    ant = c.page.text_content("#detalle-anterior [data-nombre]")
    c.page.click("#detalle-siguiente")
    c.page.wait_for_url("**ruta=talents")
    return sig == "WTech Spark" and ant == "WTech Lead", f"Siguiente de Lead: {sig}; anterior de Spark: {ant}; clic en siguiente desde Spark abre Talents"


@test("RUT-07")
def _(c):
    c.go("pantalla_detalle.html?ruta=labs", 300)
    c.page.click("#detalle-inscribirme")
    c.page.wait_for_url("**/pantalla_inscripcion.html?ruta=labs")
    c.page.wait_for_timeout(300)
    v = c.page.input_value("#ruta")
    return v == "labs", f"Ruta preseleccionada en el formulario: {v}"


@test("RUT-08")
def _(c):
    titulos = []
    for rid, nombre, _ in RUTAS:
        c.go(f"pantalla_detalle.html?ruta={rid}", 150)
        titulos.append(c.page.title())
    ok = all(t.startswith(n) for t, (_, n, _) in zip(titulos, RUTAS))
    return ok, "Títulos: " + " | ".join(titulos)


# ---------------- Actividades ----------------
@test("ACT-01")
def _(c):
    c.go("pantalla_actividades.html", 300)
    g = c.page.locator("#lista-actividades > section").count()
    a = c.page.locator("#lista-actividades article").count()
    c.page.locator("#total-semestrales").scroll_into_view_if_needed()
    c.page.wait_for_timeout(1700)
    tot = c.page.text_content("#total-semestrales")
    return g == 6 and a == 18 and tot == "15", f"{g} rutas, {a} actividades, contador semestral = {tot}"


@test("ACT-02")
def _(c):
    c.go("pantalla_actividades.html", 300)
    c.page.click("button[data-filtro=labs]")
    c.page.wait_for_timeout(300)
    vis = c.page.locator("#lista-actividades > section:not(.hidden)").evaluate_all("s => s.map(x => x.dataset.ruta)")
    pressed = c.page.get_attribute("button[data-filtro=labs]", "aria-pressed")
    return vis == ["labs"] and "ruta=labs" in c.page.url and pressed == "true", f"Visibles: {vis}; URL termina en {name(c.page.url)}; aria-pressed={pressed}"


@test("ACT-03")
def _(c):
    c.go("pantalla_actividades.html?ruta=core", 300)
    c.page.click("button[data-filtro=todas]")
    c.page.wait_for_timeout(300)
    n = c.page.locator("#lista-actividades > section:not(.hidden)").count()
    return n == 6 and "ruta=" not in c.page.url, f"Rutas visibles tras 'Todas': {n}; URL: {name(c.page.url)}"


@test("ACT-04")
def _(c):
    c.go("pantalla_actividades.html?ruta=core", 300)
    vis = c.page.locator("#lista-actividades > section:not(.hidden)").evaluate_all("s => s.map(x => x.dataset.ruta)")
    return vis == ["core"], f"Al abrir con ?ruta=core se ven: {vis}"


@test("ACT-05")
def _(c):
    c.go("pantalla_actividades.html", 300)
    c.page.click("#actividades-connect a:has-text('Ver ruta completa')")
    c.page.wait_for_url("**/pantalla_detalle.html?ruta=connect")
    c.page.wait_for_timeout(300)
    return c.page.text_content("#detalle-titulo") == "WTech Connect", "Abre el detalle de WTech Connect"


# ---------------- Formulario ----------------
def llenar(p, **kw):
    datos = dict(nombre="Laura Prueba", correo="laura.prueba@ucatolica.edu.co", perfil="estudiante",
                 programa="ing-sistemas", ruta="connect", autorizacion=True)
    datos.update(kw)
    p.fill("#nombre", datos["nombre"])
    p.fill("#correo", datos["correo"])
    if datos["perfil"]:
        p.select_option("#perfil", datos["perfil"])
    if datos["programa"]:
        p.select_option("#programa", datos["programa"])
    if datos["ruta"]:
        p.select_option("#ruta", datos["ruta"])
    if datos["autorizacion"]:
        p.check("#autorizacion")


@test("FRM-01")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    c.page.click("button[type=submit]")
    c.page.wait_for_timeout(300)
    err = c.page.text_content("#form-error")
    return c.page.is_visible("#form-error") and not c.sent, f"Mensaje: «{err}»; envíos a Google: {len(c.sent)}"


@test("FRM-02")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    llenar(c.page, correo="correo-sin-arroba")
    c.page.click("button[type=submit]")
    c.page.wait_for_timeout(300)
    err = c.page.text_content("#form-error")
    return "Correo" in err and not c.sent, f"Mensaje: «{err}»; envíos: {len(c.sent)}"


@test("FRM-03")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    llenar(c.page, autorizacion=False)
    c.page.click("button[type=submit]")
    c.page.wait_for_timeout(300)
    err = c.page.text_content("#form-error")
    return "autorizar" in err and not c.sent, f"Mensaje: «{err}»; envíos: {len(c.sent)}"


@test("FRM-04")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    llenar(c.page, nombre="Al")
    c.page.click("button[type=submit]")
    c.page.wait_for_timeout(300)
    err = c.page.text_content("#form-error")
    return "Nombre" in err and not c.sent, f"Mensaje: «{err}»; envíos: {len(c.sent)}"


@test("FRM-05")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    llenar(c.page)
    c.page.click("button[type=submit]")
    c.page.wait_for_selector("#form-exito:not(.hidden)", timeout=8000)
    datos = {k: v[0] for k, v in parse_qs(c.sent[0]).items()} if c.sent else {}
    esperado = {"entry.1485953118": "Laura Prueba", "entry.1875862099": "laura.prueba@ucatolica.edu.co",
                "entry.27644506": "Estudiante", "entry.1890424282": "Ingeniería de Sistemas y Computación",
                "entry.906089821": "WTech Connect"}
    ok = all(datos.get(k) == v for k, v in esperado.items()) and datos.get("entry.1542243545", "").startswith("Sí autoriza")
    msg = re.sub(r"\s+", " ", c.page.text_content("#form-exito p")).strip()
    return ok, f"Se enviaron {len(datos)} campos con nombres legibles; confirmación: «{msg}»"


@test("FRM-06")
def _(c):
    malos = []
    for rid, _, _ in RUTAS:
        c.go(f"pantalla_inscripcion.html?ruta={rid}", 200)
        if c.page.input_value("#ruta") != rid:
            malos.append(rid)
    return not malos, "Las 6 rutas se preseleccionan desde la URL" if not malos else f"Fallan: {malos}"


@test("FRM-07")
def _(c):
    c.go("pantalla_inscripcion.html", 200)
    ops = c.page.locator("#ruta option:not([disabled])").all_text_contents()
    ok = len(ops) == 7 and all(any(o.startswith(n) for o in ops) for _, n, _ in RUTAS) and "Aún no lo sé" in ops[-1]
    return ok, f"{len(ops)} opciones: " + "; ".join(o.split(' — ')[0] for o in ops)


@test("FRM-08")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    llenar(c.page)
    c.page.click("button[type=submit]")
    c.page.wait_for_selector("#form-exito:not(.hidden)")
    c.page.click("#nueva-inscripcion")
    c.page.wait_for_timeout(200)
    vacio = c.page.input_value("#nombre") == "" and not c.page.is_checked("#autorizacion")
    return vacio and c.page.is_visible("#form-inscripcion"), "El formulario vuelve a mostrarse vacío"


@test("FRM-09")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    c.page.unroute("**/formResponse*")
    c.page.route("**/formResponse*", lambda r: r.abort("internetdisconnected"))
    llenar(c.page)
    c.page.click("button[type=submit]")
    c.page.wait_for_timeout(1200)
    err = c.page.text_content("#form-error")
    boton = c.page.text_content("button[type=submit] span")
    oculto = c.page.is_hidden("#form-exito")
    return "conexión" in err and boton == "Enviar inscripción" and oculto, f"Mensaje: «{err}»; botón: «{boton}»; confirmación oculta: {oculto}"


@test("FRM-10")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    c.page.evaluate("localStorage.removeItem('wtech-inscripciones')")
    llenar(c.page)
    c.page.click("button[type=submit]")
    c.page.wait_for_selector("#form-exito:not(.hidden)")
    guardadas = c.page.evaluate("JSON.parse(localStorage.getItem('wtech-inscripciones') || '[]')")
    ok = len(guardadas) == 1 and guardadas[0].get("correo") == "laura.prueba@ucatolica.edu.co"
    return ok, f"Inscripciones en el respaldo del navegador: {len(guardadas)}"


# ---------------- Responsive ----------------
@test("RES-01")
def _(c):
    c.close()
    c.new(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True) if c.browser.browser_type.name != "firefox" else c.new(viewport={"width": 390, "height": 844})
    c.go("pantalla_inicio.html")
    desk = c.page.is_visible("nav[aria-label='Navegación principal']")
    c.page.click("[data-menu-toggle]")
    c.page.wait_for_timeout(300)
    abierto = c.page.is_visible("#menu-movil")
    exp = c.page.get_attribute("[data-menu-toggle]", "aria-expanded")
    c.page.click("[data-menu-toggle]")
    c.page.wait_for_timeout(200)
    cerrado = c.page.is_hidden("#menu-movil")
    return (not desk) and abierto and exp == "true" and cerrado, f"Menú de escritorio oculto: {not desk}; abre: {abierto} (aria-expanded={exp}); cierra: {cerrado}"


def sin_desborde(c, ancho):
    c.close()
    c.new(viewport={"width": ancho, "height": 900})
    malos = []
    for p in PAGES:
        c.go(p, 300)
        sw = c.page.evaluate("document.documentElement.scrollWidth")
        if sw > ancho + 1:
            malos.append(f"{p} ({sw}px)")
    return not malos, f"Ancho {ancho}px: " + ("ninguna pantalla se desborda" if not malos else "desbordan " + ", ".join(malos))


@test("RES-02")
def _(c):
    return sin_desborde(c, 390)


@test("RES-03")
def _(c):
    return sin_desborde(c, 768)


# ---------------- Animaciones / UX ----------------
@test("ANI-01")
def _(c):
    obs, ok = [], True
    for p in PAGES:
        c.go(p, 300)
        h = c.page.evaluate("document.documentElement.scrollHeight")
        y = 0
        while y < h:
            y += 500
            c.page.mouse.wheel(0, 500)
            c.page.wait_for_timeout(100)
        c.page.wait_for_timeout(1600)
        inv = c.page.evaluate("""[...document.querySelectorAll('body *')].filter(e => e.offsetParent
            && !e.closest('.hidden, header, .volver-arriba') && parseFloat(getComputedStyle(e).opacity) < 0.05).length""")
        ok &= inv == 0
        obs.append(f"{p.replace('pantalla_', '').replace('.html', '')}: {inv}")
    return ok, "Elementos invisibles al final del recorrido: " + ", ".join(obs)


@test("ANI-02")
def _(c):
    c.go("pantalla_quienessomos.html", 300)
    c.page.locator("#objetivos").scroll_into_view_if_needed()
    c.page.wait_for_timeout(2000)
    vals = c.page.locator("[data-contar]").all_text_contents()
    return vals == ["12", "50", "50"], f"Valores finales de los contadores: {vals}"


@test("ANI-03")
def _(c):
    c.go("pantalla_actividades.html", 300)
    antes = c.page.evaluate("document.querySelector('[data-purpose=site-navigation-header] > div').offsetHeight")
    c.page.mouse.wheel(0, 1500)
    c.page.wait_for_timeout(700)
    despues = c.page.evaluate("document.querySelector('[data-purpose=site-navigation-header] > div').offsetHeight")
    barra = c.page.evaluate("getComputedStyle(document.querySelector('.barra-progreso')).transform")
    volver = c.page.is_visible(".volver-arriba.visible")
    c.page.click(".volver-arriba")
    c.page.wait_for_timeout(1200)
    arriba = c.page.evaluate("window.scrollY")
    ok = despues < antes and barra not in ("none", "matrix(0, 0, 0, 1, 0, 0)") and volver and arriba < 5
    return ok, f"Altura del encabezado {antes}→{despues}px; barra de progreso avanza: {barra != 'none'}; botón volver arriba visible: {volver}; posición tras pulsarlo: {arriba}px"


@test("ANI-04")
def _(c):
    c.close()
    c.new(reduced_motion="reduce")
    c.go("pantalla_quienessomos.html", 300)
    rv = c.page.locator(".rv").count()
    c.page.locator("#objetivos").scroll_into_view_if_needed()
    c.page.wait_for_timeout(300)
    vals = c.page.locator("[data-contar]").all_text_contents()
    return rv == 0 and vals == ["12", "50", "50"], f"Elementos con animación de entrada: {rv}; contadores muestran el valor final directamente: {vals}"


# ---------------- Accesibilidad ----------------
@test("ACC-01")
def _(c):
    sin = []
    for p in PAGES:
        c.go(p, 300)
        n = c.page.evaluate("[...document.images].filter(i => !i.hasAttribute('alt') || (i.alt.trim()==='' && !i.closest('[aria-hidden]'))).map(i=>i.id||i.src.slice(0,40))")
        sin += [f"{p}: {x}" for x in n]
    return not sin, "Todas las imágenes tienen texto alternativo" if not sin else f"Sin alt: {sin}"


@test("ACC-02")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    sin = c.page.evaluate("[...document.querySelectorAll('#form-inscripcion input, #form-inscripcion select')].filter(e => !document.querySelector(`label[for='${e.id}']`)).map(e=>e.name)")
    return not sin, "Los 6 campos tienen etiqueta asociada" if not sin else f"Sin etiqueta: {sin}"


@test("ACC-03")
def _(c):
    obs, ok = [], True
    for p in PAGES:
        c.go(p, 200)
        n = c.page.locator("h1").count()
        ok &= n == 1
        obs.append(f"{p.replace('pantalla_', '').replace('.html', '')}: {n}")
    return ok, "Encabezados h1 por pantalla: " + ", ".join(obs)


@test("ACC-04")
def _(c):
    malos = [p for p in PAGES + ["index.html"] if '<html lang="es"' not in (ROOT / p).read_text(encoding="utf-8")]
    return not malos, "Todas las páginas declaran idioma español" if not malos else f"Sin lang=es: {malos}"


@test("ACC-05")
def _(c):
    c.go("pantalla_inscripcion.html", 300)
    orden = []
    for _ in range(25):
        c.page.keyboard.press("Tab")
        orden.append(c.page.evaluate("document.activeElement.id || document.activeElement.textContent.trim().slice(0,20)"))
    campos = ["nombre", "correo", "perfil", "programa", "ruta", "autorizacion"]
    pos = [orden.index(x) for x in campos if x in orden]
    ok = len(pos) == 6 and pos == sorted(pos)
    return ok, "Orden de foco con Tab: " + " → ".join(o for o in orden if o)


# ---------------- Calidad técnica ----------------
@test("ERR-01")
def _(c):
    errores = []
    for p in PAGES + ["pantalla_detalle.html?ruta=lead", "pantalla_actividades.html?ruta=labs"]:
        c.errors.clear()
        c.go(p, 600)
        errores += [f"{p}: {e}" for e in c.errors]
    return not errores, "Sin errores de JavaScript en consola" if not errores else "; ".join(errores)


@test("REN-01")
def _(c):
    tiempos = []
    for p in PAGES:
        t0 = time.time()
        c.page.goto(BASE + p, wait_until="load")
        tiempos.append((p, round((time.time() - t0), 2)))
    peor = max(t for _, t in tiempos)
    return peor < 3, "Carga completa (archivos locales + recursos de internet): " + ", ".join(f"{p.replace('pantalla_', '').replace('.html', '')} {t}s" for p, t in tiempos)


def main():
    results = {}
    with sync_playwright() as pw:
        for b in BROWSERS:
            if b == "firefox":
                browser = pw.firefox.launch()
            else:
                browser = pw.chromium.launch(channel="msedge" if b == "edge" else "chrome")
            version = browser.version
            res = {}
            for tid, fn in TESTS.items():
                c = Ctx(browser)
                try:
                    ok, obs = fn(c)
                    res[tid] = {"ok": bool(ok), "obs": obs}
                except Exception as e:
                    res[tid] = {"ok": False, "obs": "Error en la ejecución: " + str(e).splitlines()[0][:200]}
                finally:
                    try:
                        c.close()
                    except Exception:
                        pass
                print(b, tid, "OK" if res[tid]["ok"] else "FALLA", "-", res[tid]["obs"][:140], flush=True)
            results[b] = {"version": version, "fecha": time.strftime("%Y-%m-%d %H:%M"), "resultados": res}
            browser.close()
    OUT.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
