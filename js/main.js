
/* =====================================================================
   CONFIGURACIÓN: edita solo este bloque para publicar con datos reales
   ===================================================================== */
const CONFIG = {
    whatsapp: "593984797821",
    maps: "https://share.google/CpuwObotGdIJlNsUm",
    horario: "Consúltalo por WhatsApp",
    preciosConfirmados: false,        // cambia a true cuando pongas el menú real
    logo: "",                         // ruta del logo en versión clara, ej. "img/logo.png"
    redes: { facebook: "", instagram: "", tiktok: "" }  // solo cuentas verificadas
};

/* Fotos provisionales de Unsplash. Reemplaza cada valor por la ruta de la foto real. */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;
const FOTOS = {
    hero: U("1737976685095-833ed51e7fcc", 1800),
    coleccion: U("1734692928513-351516b38869", 1200),
    esencia1: U("1745879985235-d3f2ad8b58c3"),
    esencia2: U("1757332914733-212a7af33f0d", 700),
    g1: U("1646303339019-a57056b180ae"),
    g2: U("1772986258634-a729cd51aea4", 1200),
    g3: U("1689511327380-065440a857b1"),
    g4: U("1766841683746-43bfb2cf5104", 700),
    g5: U("1573710661345-610f790e1218", 1600)
};

/* Reseñas: copia el nombre tal como aparece en Google en el campo "nombre" */
const RESENAS = [
    { nombre: "", texto: "Los postres son espectaculares, tienen una presentación tan realista que parecen frutas de verdad y, además, son deliciosos." },
    { nombre: "", texto: "Realmente fue una experiencia espectacular… sus sabores se conjugan y te dan una sensación muy especial al paladar." },
    { nombre: "", texto: "" },   // pega aquí una tercera reseña real
    { nombre: "", texto: "" }    // pega aquí una cuarta reseña real
];
const LOGO_GOOGLE = "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/google/google-original.svg";

/* Menú de ejemplo: nombres, descripciones y precios por confirmar */
const PRODUCTOS = [
    { id: "estrella", nombre: "Postre estrella", desc: "Nuestra creación insignia.", precio: 6.50, foto: U("1602351447937-745cb720612f", 700) },
    { id: "postre", nombre: "Postre de chocolate", desc: "Cacao intenso y textura cremosa.", precio: 5.00, foto: U("1562023692-9283c11284bd", 700) },
    { id: "hiper", nombre: "Creación hiperrealista", desc: "Parece una fruta. Se descubre al partirla.", precio: 6.00, foto: U("1530648672449-81f6c723e2f1", 700) },
    { id: "artesanal", nombre: "Chocolate artesanal", desc: "Bocados de chocolate elaborados a mano.", precio: 8.00, foto: U("1549007994-cb92caebd54b", 700) },
    { id: "especial", nombre: "Postre especial", desc: "Una combinación de sabores poco común.", precio: 5.50, foto: U("1713274782299-0b97a3e435f3", 700) },
    { id: "casa", nombre: "Especialidad de la casa", desc: "Selección surtida para regalar o compartir.", precio: 12.00, foto: U("1682120501920-7ce18b00237a", 700) },
    { id: "bebida", nombre: "Bebida de chocolate", desc: "Chocolate caliente, denso y aromático.", precio: 3.50, foto: U("1542990253-0d0f5be5f0ed", 700) },
    { id: "temporada", nombre: "Producto de temporada", desc: "Cambia con la fruta y la época del año.", precio: 6.00, foto: U("1694067609280-5837ebf9e64f", 700) }
];

/* ===================================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const usd = n => "$" + n.toFixed(2);
const waURL = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;

function cargarFoto(img, src) {
    img.addEventListener("error", () => img.closest(".ph").classList.add("sin-foto"), { once: true });
    img.src = src;
}
$$("img[data-foto]").forEach(i => cargarFoto(i, FOTOS[i.dataset.foto]));
$$("[data-wa]").forEach(a => { a.href = waURL(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-maps]").forEach(a => a.href = CONFIG.maps);
$$("[data-horario]").forEach(e => e.textContent = CONFIG.horario);
if (CONFIG.logo) $$("[data-logo]").forEach(a => { a.innerHTML = ""; const i = new Image(); i.src = CONFIG.logo; i.alt = "Sumak Wuili Chocolatería"; i.style.height = "48px"; a.append(i); });
$("#anio").textContent = new Date().getFullYear();
/* Iconos de Tabler Icons (licencia MIT), incrustados para que no dependan de la red */
const ICONO_RED = {
    "facebook": "<path d=\"M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3\" />",
    "instagram": "<path d=\"M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z\" /> <path d=\"M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M16.5 7.5l0 .01\" />",
    "tiktok": "<path d=\"M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z\" />"
};
const COLOR_RED = { facebook: "#0866FF", instagram: "url(#ig)", tiktok: "#fff" };
const DEGRADADO_IG = '<defs><linearGradient id="ig" gradientUnits="userSpaceOnUse" x1="4" y1="21" x2="20" y2="3"><stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/><stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs>';
/* Facebook e Instagram siempre visibles; se vuelven enlace al poner la URL en CONFIG.redes */
Object.entries(CONFIG.redes).forEach(([red, url]) => {
    if (!url && red === "tiktok") return;
    const nombre = red[0].toUpperCase() + red.slice(1);
    const el = document.createElement(url ? "a" : "span");
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; el.setAttribute("aria-label", nombre); }
    else { el.setAttribute("role", "img"); el.setAttribute("aria-label", nombre + " (enlace pendiente)"); el.title = nombre + ": enlace pendiente"; }
    el.className = red;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="${COLOR_RED[red]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${red === "instagram" ? DEGRADADO_IG : ""}${ICONO_RED[red]}</svg>`;
    $("#redes").append(el);
});
if (!CONFIG.preciosConfirmados) $("#aviso").textContent = "Menú y precios referenciales. El valor final se confirma por WhatsApp.";

/* Reseñas */
RESENAS.forEach(r => {
    const q = document.createElement("blockquote");
    q.innerHTML = `<p></p><footer class="autor"><span class="avatar" aria-hidden="true"></span><span><b></b>Reseña en Google</span><img class="g" src="${LOGO_GOOGLE}" alt="Google" width="28" height="28"></footer>`;
    $("p", q).textContent = r.texto ? `“${r.texto}”` : "Espacio reservado para una reseña real de Google.";
    $("b", q).textContent = r.nombre || "Nombre pendiente";
    $(".avatar", q).textContent = r.nombre ? r.nombre.trim()[0].toUpperCase() : "?";
    $("#opiniones").append(q);
});

/* Slider de opiniones */
const slides = $$("#opiniones blockquote"), sinMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
let actual = 0, timer, pausado = sinMov, encima = false, visible = false;
slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", `Ver opinión ${i + 1} de ${slides.length}`);
    b.addEventListener("click", () => ir(i));
    $("#puntos").append(b);
});
function programar() {
    clearTimeout(timer);
    if (!pausado && !encima && visible) timer = setTimeout(() => ir(actual + 1), 5500);
}
function ir(i) {
    actual = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("activa", n === actual));
    $$("#puntos button").forEach((b, n) => b.setAttribute("aria-current", n === actual));
    programar();
}
function iconoPausa() {
    $("#pausa i").className = "ph-light " + (pausado ? "ph-play" : "ph-pause");
    $("#pausa").setAttribute("aria-label", pausado ? "Reanudar el carrusel" : "Pausar el carrusel");
}
$("#ant").addEventListener("click", () => ir(actual - 1));
$("#sig").addEventListener("click", () => ir(actual + 1));
$("#pausa").addEventListener("click", () => { pausado = !pausado; iconoPausa(); programar(); });
const pista = $("#opiniones");
pista.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { encima = true; programar(); } });
pista.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { encima = false; programar(); } });
let x0 = null;
pista.addEventListener("pointerdown", e => x0 = e.clientX);
pista.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) ir(actual + (e.clientX < x0 ? 1 : -1)); x0 = null; });
pista.addEventListener("pointercancel", () => x0 = null);
new IntersectionObserver(([en]) => { visible = en.isIntersecting; programar(); }, { threshold: .3 }).observe(pista);
iconoPausa(); ir(0);

/* Tarjetas */
const qtyHTML = (n, label) => `<div class="qty"><button type="button" data-d="-1" aria-label="Quitar uno de ${label}">−</button><output>${n}</output><button type="button" data-d="1" aria-label="Agregar uno de ${label}">+</button></div>`;
PRODUCTOS.forEach(p => {
    const el = document.createElement("article");
    el.className = "card"; el.dataset.id = p.id;
    el.innerHTML = `<div class="ph"><img alt="${p.nombre}" loading="lazy"></div>
    <div class="card-b"><h3>${p.nombre}</h3><p>${p.desc}</p>
    <div class="precio"><b>${usd(p.precio)}</b>${qtyHTML(1, p.nombre)}</div>
    <button type="button" class="btn btn-bronce add"><i class="ph-light ph-shopping-bag"></i> Agregar al carrito</button></div>`;
    cargarFoto($("img", el), p.foto);
    $("#grid").append(el);
});

/* Carrito */
let cart = {};
try {
    const saved = JSON.parse(localStorage.getItem("sw_cart") || "{}");
    PRODUCTOS.forEach(p => { const n = parseInt(saved[p.id], 10); if (n > 0) cart[p.id] = Math.min(n, 50); });
} catch (e) { }
const enCarrito = () => PRODUCTOS.filter(p => cart[p.id]).map(p => ({ ...p, n: cart[p.id], total: cart[p.id] * p.precio }));
const subtotal = () => enCarrito().reduce((s, p) => s + p.total, 0);

let vaciarT;
function resetVaciar() { clearTimeout(vaciarT); $("#vaciar").classList.remove("confirmar"); $("#vaciar span").textContent = "Vaciar carrito"; }
function pintar() {
    resetVaciar();
    const list = enCarrito(), count = list.reduce((s, p) => s + p.n, 0);
    $("#badge").textContent = count;
    $("#drFoot").hidden = !list.length;
    $("#drSub").textContent = usd(subtotal());
    $("#items").innerHTML = list.length ? list.map(p => `
    <div class="item" data-id="${p.id}">
      <div class="ph"><img src="${p.foto}" alt="" onerror="this.parentNode.classList.add('sin-foto')"></div>
      <div><h4>${p.nombre}</h4>${qtyHTML(p.n, p.nombre)}</div>
      <div class="item-r">${usd(p.total)}<button class="quitar" aria-label="Eliminar ${p.nombre}"><i class="ph-light ph-trash"></i></button></div>
    </div>`).join("")
        : `<div class="vacio"><i class="ph-light ph-shopping-bag"></i><p>Tu carrito está vacío.</p><button class="btn btn-borde" data-ir="#productos">Ver productos</button></div>`;
    $("#resumen").innerHTML = list.length ? list.map(p => `<div class="linea"><span>${p.n} × ${p.nombre}<small>${usd(p.precio)} c/u</small></span><span>${usd(p.total)}</span></div>`).join("") +
        `<div class="totales"><div class="linea"><span>Subtotal</span><span>${usd(subtotal())}</span></div><div class="linea"><span>Envío</span><span>Por confirmar</span></div><div class="linea tot"><span>Total estimado</span><span>${usd(subtotal())}</span></div></div>`
        : `<p style="margin-top:14px;font-size:.86rem">Aún no has agregado productos. <a href="#productos" style="text-decoration:underline">Elegir productos</a></p>`;
    try { localStorage.setItem("sw_cart", JSON.stringify(cart)); } catch (e) { }
}

let toastT;
function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200);
}
const cartOpen = o => { document.body.classList.toggle("cart-open", o); if (o) setTimeout(() => $(".dr-head button").focus(), 80); };
const irA = sel => { cartOpen(false); $(sel).scrollIntoView(); };

$("#grid").addEventListener("click", e => {
    const card = e.target.closest(".card"); if (!card) return;
    const out = $("output", card), d = e.target.closest("[data-d]");
    if (d) out.textContent = Math.min(20, Math.max(1, +out.textContent + +d.dataset.d));
    if (e.target.closest(".add")) {
        cart[card.dataset.id] = Math.min(50, (cart[card.dataset.id] || 0) + +out.textContent);
        out.textContent = 1; pintar();
        const b = $("#badge"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
        toast("Agregado al carrito");
    }
});
$("#items").addEventListener("click", e => {
    const ir = e.target.closest("[data-ir]"); if (ir) return irA(ir.dataset.ir);
    const item = e.target.closest(".item"); if (!item) return;
    const id = item.dataset.id, d = e.target.closest("[data-d]");
    if (d) cart[id] = Math.min(50, cart[id] + +d.dataset.d);
    if (e.target.closest(".quitar") || cart[id] < 1) delete cart[id];
    if (d || e.target.closest(".quitar")) pintar();
});
$$("[data-open-cart]").forEach(b => b.addEventListener("click", () => cartOpen(true)));
$$("[data-close-cart]").forEach(b => b.addEventListener("click", () => cartOpen(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") cartOpen(false); });
$("#vaciar").addEventListener("click", e => {
    const b = e.currentTarget;
    if (!b.classList.contains("confirmar")) {
        b.classList.add("confirmar"); $("span", b).textContent = "Toca otra vez para vaciar";
        vaciarT = setTimeout(resetVaciar, 3500); return;
    }
    cart = {}; pintar(); toast("Carrito vaciado"); $(".dr-head button").focus();
});
$("#continuar").addEventListener("click", () => irA("#pedido"));

/* Envío por WhatsApp */
$("#form").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => $("#" + id).value.trim();
    let primero = null;
    [["nombre", "Escribe tu nombre."], ["telefono", "Escribe un teléfono válido."], ["direccion", "Escribe la dirección de entrega."], ["sector", "Indica el sector o barrio."]].forEach(([id, msg]) => {
        const f = $("#" + id);
        const ok = id === "telefono" ? v(id).replace(/\D/g, "").length >= 7 : v(id).length > 1;
        f.setAttribute("aria-invalid", !ok); f.nextElementSibling.textContent = ok ? "" : msg;
        if (!ok && !primero) primero = f;
    });
    const list = enCarrito(), m = $("#formMsg");
    m.textContent = "";
    if (primero) return primero.focus();
    if (!list.length) { m.textContent = "Agrega al menos un producto antes de confirmar."; return; }
    const texto = [
        "Hola, Sumak Wuili. Quiero realizar el siguiente pedido:", "",
        "*Productos:*", ...list.map(p => `• ${p.n} × ${p.nombre}: ${usd(p.total)}`), "",
        "*Datos de entrega:*",
        `Nombre: ${v("nombre")}`, `Teléfono: ${v("telefono")}`, `Dirección: ${v("direccion")}`, `Sector: ${v("sector")}`,
        v("referencia") ? `Referencia: ${v("referencia")}` : null, v("notas") ? `Indicaciones: ${v("notas")}` : null, "",
        `Subtotal${CONFIG.preciosConfirmados ? "" : " (referencial)"}: ${usd(subtotal())}`, "",
        "Por favor, confirmen disponibilidad, costo de envío y total del pedido."
    ].filter(l => l !== null).join("\n");
    const url = waURL(texto);
    if (!window.open(url, "_blank")) location.href = url;
});

/* Navegación */
const burger = $("#burger"), panel = $("#menu");
function menu(abrir) {
    document.body.classList.toggle("menu-open", abrir);
    burger.setAttribute("aria-expanded", abrir);
    burger.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    $("main").inert = $(".pie").inert = abrir;
}
const menuAbierto = () => document.body.classList.contains("menu-open");
burger.addEventListener("click", () => menu(!menuAbierto()));
panel.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
$$(".nav [data-open-cart], .nav .logo").forEach(el => el.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape" && menuAbierto()) { menu(false); burger.focus(); } });
matchMedia("(min-width:1101px)").addEventListener("change", e => { if (e.matches) menu(false); });
const marca = document.createElement("div");
marca.style.cssText = "position:absolute;top:0;left:0;width:1px;height:40px;pointer-events:none";
document.body.prepend(marca);
new IntersectionObserver(([en]) => $("#nav").classList.toggle("solid", !en.isIntersecting)).observe(marca);

pintar();

/* El botón flotante no tapa el botón de confirmar */
new IntersectionObserver(([en]) => $(".wa").classList.toggle("oculto", en.isIntersecting)).observe($("#form button[type=submit]"));

/* Animaciones de scroll: el contenido es visible aunque GSAP no cargue */
if (window.gsap && window.ScrollTrigger && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set("[data-reveal], .card", { opacity: 0, y: 46 });
    ScrollTrigger.batch("[data-reveal], .card", {
        start: "top 90%", once: true,
        onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: .1, ease: "power3.out", overwrite: true, clearProps: "transform" })
    });
    gsap.to("#heroPh", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    $$(".gal .mov").forEach(m => gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: m.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
    const n = { v: 0 };
    gsap.to(n, { v: 4.9, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: "#nota", start: "top 85%", once: true }, onUpdate: () => $("#nota").textContent = n.v.toFixed(1) });
    addEventListener("load", () => ScrollTrigger.refresh());
}