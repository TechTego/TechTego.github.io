// ===== CONFIG =====
const WHATSAPP_NUMBER = "51923176638"; // <-- CAMBIA TU NÚMERO (sin +)

// ===== DATA =====
const CATEGORY_INFO = {
  streaming:   { name: "Streaming",   icon: "🎬", desc: "HBO, Disney+, Crunchyroll, Prime Video" },
  software:    { name: "Software",    icon: "⚙",  desc: "Filmora, CapCut Pro, Adobe" },
  ia:          { name: "IA",          icon: "🤖", desc: "ChatGPT Pro, Gemini Pro, Perplexity" },
  windows:     { name: "Windows",     icon: "🪟", desc: "Claves Windows 10 / 11" },
  office:      { name: "Office",      icon: "🧾", desc: "Office 2024 permanente / Office 365 anual" },

  // ✅ NUEVA CATEGORÍA (key en minúscula, consistente con PRODUCTS)
  socialmedia: { name: "Seguidores, Likes y Vistas", icon: "📈", desc: "TikTok, Instagram, YouTube" },
};

const PRODUCTS = [
  // Streaming
  { id:"hbo",         name:"HBO",            plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/HBO.png" },
  { id:"disney",      name:"Disney+",        plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/Disney.jpeg" },
  { id:"crunchyroll", name:"Crunchyroll",    plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/Crunchyroll.jpeg" },
  { id:"prime",       name:"Prime Video",    plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/PrimeVideo.jpeg" },
  { id:"youtube",     name:"YouTube Premium",plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/Youtube.png" },
  { id:"appletv",     name:"Apple TV",       plan:"x 1 mes", category:"streaming", icon:"🎬", image:"img/AppleTV.png" },

  // Software
  { id:"filmora",  name:"Filmora",    plan:"x 1 mes",   category:"software", icon:"⚙", image:"img/Filmora.jpeg" },
  { id:"capcut",   name:"CapCut Pro", plan:"x 1 mes",   category:"software", icon:"⚙", image:"img/CapCut.jpeg" },
  { id:"adobe",    name:"Adobe",      plan:"x 3 meses", category:"software", icon:"⚙", image:"img/Adobe.jpeg" },
  { id:"autodesk", name:"Autodesk",   plan:"x 1 mes",   category:"software", icon:"⚙", image:"img/Autodesk.png" },

  // IA
  { id:"chatgptpro", name:"ChatGPT Pro", plan:"x 1 mes", category:"ia", icon:"🤖", image:"img/ChatGpt.jpeg" },
  { id:"gemini",     name:"Gemini Pro",  plan:"x 1 mes", category:"ia", icon:"🤖", image:"img/Gemini.jpeg" },
  { id:"perplexity", name:"Perplexity",  plan:"x 1 mes", category:"ia", icon:"🤖", image:"img/Perplexity.jpeg" },

  // Windows
  { id:"win10", name:"Windows 10", plan:"Clave de acceso", category:"windows", icon:"🪟", image:"img/Win10.jpeg" },
  { id:"win11", name:"Windows 11", plan:"Clave de acceso", category:"windows", icon:"🪟", image:"img/Win11.jpeg" },

  // ✅ Social media (Seguidores / Likes / Vistas)
  // OJO: asegúrate de tener estas imágenes en tu carpeta /img con estos nombres:
  // img/Tiktok.png, img/Instagram.png, img/Youtube.png
  { id:"tiktok-100seguidores",    name:"TikTok Seguidores",    plan:"100 seguidores", category:"socialmedia", icon:"📈", image:"img/Titkok.png" },
  { id:"tiktok-500seguidores",    name:"TikTok Seguidores",    plan:"500 seguidores", category:"socialmedia", icon:"📈", image:"img/Titkok.png" },
  { id:"tiktok-1000vistas",       name:"TikTok Vistas",        plan:"1000 vistas",    category:"socialmedia", icon:"📈", image:"img/Titkok.png" },
  { id:"tiktok-5000vistas",       name:"TikTok Vistas",        plan:"5000 vistas",    category:"socialmedia", icon:"📈", image:"img/Titkok.png" },

  { id:"instagram-100likes",      name:"Instagram Likes",      plan:"100 likes",      category:"socialmedia", icon:"📈", image:"img/IG.png" },
  { id:"instagram-500likes",      name:"Instagram Likes",      plan:"500 likes",      category:"socialmedia", icon:"📈", image:"img/IG.png" },
  { id:"instagram-100seguidores", name:"Instagram Seguidores", plan:"100 seguidores", category:"socialmedia", icon:"📈", image:"img/IG.png" },
  { id:"instagram-500seguidores", name:"Instagram Seguidores", plan:"500 seguidores", category:"socialmedia", icon:"📈", image:"img/IG.png" },

  { id:"youtube-1000vistas",      name:"YouTube Vistas",       plan:"1000 vistas",    category:"socialmedia", icon:"📈", image:"img/Youtube.png" },
  { id:"youtube-5000vistas",      name:"YouTube Vistas",       plan:"5000 vistas",    category:"socialmedia", icon:"📈", image:"img/Youtube.png" },

  // Office
  { id:"office2024", name:"Office 2024", plan:"Permanente", category:"office", icon:"📄", image:"img/Office2024.jpeg" },
  { id:"office365",  name:"Office 365",  plan:"x 1 año",    category:"office", icon:"📄", image:"img/Office365.jpeg" },
];

// ===== HELPERS =====
const $ = (sel) => document.querySelector(sel);

function setYear(){
  const y = $("#year");
  if(y) y.textContent = new Date().getFullYear();
}

function getParam(key){
  const url = new URL(window.location.href);
  return url.searchParams.get(key);
}

function waLink(message){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function categoryName(id){ return CATEGORY_INFO[id]?.name || "Categoría"; }
function categoryDesc(id){ return CATEGORY_INFO[id]?.desc || ""; }

function productsByCategory(cat){
  return PRODUCTS.filter(p => p.category === cat);
}

function findProduct(id){
  return PRODUCTS.find(p => p.id === id);
}

// ===== VALIDACIÓN (para detectar errores rápido) =====
function validateData(){
  const errors = [];
  const warnings = [];

  // Validar WhatsApp number
  if(!/^\d{8,15}$/.test(WHATSAPP_NUMBER)){
    warnings.push(`WHATSAPP_NUMBER raro: "${WHATSAPP_NUMBER}" (usa solo dígitos, 8-15).`);
  }

  const catKeys = new Set(Object.keys(CATEGORY_INFO));

  const ids = new Set();
  PRODUCTS.forEach((p, i) => {
    const ctx = `PRODUCTS[${i}] (${p?.id || "sin-id"})`;

    if(!p || typeof p !== "object"){
      errors.push(`${ctx}: producto inválido (no es objeto).`);
      return;
    }

    if(!p.id || typeof p.id !== "string") errors.push(`${ctx}: falta "id".`);
    if(p.id && p.id !== p.id.toLowerCase()) warnings.push(`${ctx}: id debería ser minúscula -> "${p.id}".`);

    if(p.id){
      if(ids.has(p.id)) errors.push(`${ctx}: id duplicado -> "${p.id}".`);
      ids.add(p.id);
    }

    if(!p.name) errors.push(`${ctx}: falta "name".`);
    if(!p.category) errors.push(`${ctx}: falta "category".`);
    if(p.category && !catKeys.has(p.category)) errors.push(`${ctx}: category no existe en CATEGORY_INFO -> "${p.category}".`);

    if(!p.plan) warnings.push(`${ctx}: falta "plan" (se verá undefined).`);
    if(!p.image) warnings.push(`${ctx}: falta "image".`);
    if(p.image && typeof p.image === "string" && p.image.includes(" ")){
      warnings.push(`${ctx}: "image" tiene espacios -> "${p.image}" (evítalos).`);
    }
  });

  if(errors.length){
    console.error("❌ Errores de data:", errors);
    alert("Hay errores en PRODUCTS/CATEGORY_INFO. Revisa consola (F12).");
  } else {
    console.log("✅ Data OK. Warnings:", warnings);
    if(warnings.length) console.warn("⚠️ Warnings:", warnings);
  }
}

// ===== MENU MOBILE =====
function setupMenu(){
  const menuBtn = $("#menuBtn");
  const nav = $("#nav");
  if(!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => nav.classList.toggle("is-open"));
  nav.addEventListener("click", (e) => {
    if(e.target.tagName === "A") nav.classList.remove("is-open");
  });
}

// ===== CARDS =====
function createCategoryCard(catKey){
  const info = CATEGORY_INFO[catKey];
  const el = document.createElement("a");
  el.className = "product";
  el.href = `categoria.html?c=${encodeURIComponent(catKey)}`;
  el.innerHTML = `
    <div class="product__top">
      <div class="product__icon">${info.icon}</div>
      <span class="badge">VER</span>
    </div>
    <h3 class="product__name">${info.name}</h3>
    <p class="product__plan">${info.desc}</p>
    <p class="product__hint">Entrar a la categoría</p>
  `;
  return el;
}

function createProductCard(p){
  const el = document.createElement("a");
  el.className = "product";
  el.href = `producto.html?id=${encodeURIComponent(p.id)}`;
  el.innerHTML = `
    <div class="product__top">
      <div class="product__icon">${p.icon}</div>
      <span class="badge">${(p.category || "").toUpperCase()}</span>
    </div>

    <div class="product__thumb">
      <img src="${p.image}" alt="${p.name}">
    </div>

    <h3 class="product__name">${p.name}</h3>
    <p class="product__plan">${p.plan ?? ""}</p>
    <p class="product__hint">Ver producto</p>
  `;
  return el;
}

// ===== HOME =====
window.renderHomeCategories = function(){
  setupMenu();
  setYear();
  validateData(); // ✅ valida todo al cargar

  const grid = $("#categoriesGrid");
  if(grid){
    grid.innerHTML = "";
    Object.keys(CATEGORY_INFO).forEach(catKey => grid.appendChild(createCategoryCard(catKey)));
  }

  const msg = "Hola, quiero información sobre tus servicios digitales. ¿Me ayudas?";
  const waGeneral = $("#waGeneral");
  const waGeneral2 = $("#waGeneral2");
  if(waGeneral) waGeneral.href = waLink(msg);
  if(waGeneral2) waGeneral2.href = waLink(msg);

  initHomeCarousel();
};

// ===== CATEGORY PAGE =====
window.renderCategoryPage = function(){
  setupMenu();
  setYear();

  const cat = (getParam("c") || "").toLowerCase().trim();
  const title = $("#catTitle");
  const desc  = $("#catDesc");
  const grid  = $("#categoryProductsGrid");

  if(!grid) return;

  if(!CATEGORY_INFO[cat]){
    if(title) title.textContent = "Categoría no válida";
    if(desc) desc.textContent = "Vuelve al inicio y elige una categoría.";
    grid.innerHTML = "";
    return;
  }

  if(title) title.textContent = CATEGORY_INFO[cat].name;
  if(desc) desc.textContent = "Productos disponibles: " + CATEGORY_INFO[cat].desc;

  const list = productsByCategory(cat);
  grid.innerHTML = "";
  list.forEach(p => grid.appendChild(createProductCard(p)));
};

// ===== PRODUCT PAGE =====
window.renderProductPage = function(){
  setupMenu();
  setYear();

  // ✅ id se normaliza a minúscula; por eso TODOS los ids en PRODUCTS están en minúscula
  const id = (getParam("id") || "").toLowerCase().trim();
  const p = findProduct(id);

  if(!p){
    const t = $("#prodTopTitle");
    if(t) t.textContent = "Producto no encontrado";
    return;
  }

  if($("#prodTopTitle")) $("#prodTopTitle").textContent = p.name;
  if($("#prodTopPlan")) $("#prodTopPlan").textContent = "Plan: " + p.plan;

  const img = $("#prodImg");
  if(img){
    img.src = p.image;
    img.alt = p.name;
  }

  const pn = $("#prodName");
  if(pn) pn.textContent = `${p.name} ${p.plan}`;

  // WhatsApp mensaje por producto
  const msg = `Hola, quiero este producto: ${p.name} ${p.plan}`;
  const wa = $("#waBtn");
  const hint = $("#waHint");
  if(wa) wa.href = waLink(msg);
  if(hint) hint.textContent = `*Se enviará:* "${msg}"`;

  // Volver a categoría
  const back = $("#backToCat");
  if(back) back.href = `categoria.html?c=${encodeURIComponent(p.category)}`;

  // Popups
  const popup = $("#popup");
  const backdrop = $("#popupBackdrop");
  const close = $("#popupClose");
  const title = $("#popupTitle");
  const list = $("#popupList");

  function openPopup(t, items){
    if(!popup || !title || !list) return;
    title.textContent = t;
    list.innerHTML = items.map(x => `<li>${x}</li>`).join("");
    popup.classList.add("is-open");
  }
  function closePopup(){
    if(!popup) return;
    popup.classList.remove("is-open");
  }

  const btnSupport = $("#btnSupport");
  const btnTerms = $("#btnTerms");

  if(btnSupport){
    btnSupport.addEventListener("click", () => {
      openPopup("Soporte Técnico", [
        "Ayuda con acceso y activación",
        "Guía de uso y recomendaciones",
        "Soporte por WhatsApp"
      ]);
    });
  }

  if(btnTerms){
    btnTerms.addEventListener("click", () => {
      openPopup("Términos / Condiciones", [
        "Uso según plan contratado",
        "Duración según el producto",
        "No compartir datos fuera del acuerdo"
      ]);
    });
  }

  if(backdrop) backdrop.addEventListener("click", closePopup);
  if(close) close.addEventListener("click", closePopup);
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closePopup();
  });

  // Pasarela (rail)
  const rail = $("#productRail");
  if(rail){
    rail.innerHTML = "";
    PRODUCTS.forEach(x => {
      const item = document.createElement("a");
      item.className = "railItem";
      item.href = `producto.html?id=${encodeURIComponent(x.id)}`;
      item.innerHTML = `
        <div class="railItem__img"><img src="${x.image}" alt="${x.name}"></div>
        <div class="railItem__body">
          <p class="railItem__name">${x.name}</p>
          <p class="railItem__plan">${x.plan ?? ""}</p>
        </div>
      `;
      rail.appendChild(item);
    });
  }
};

// ===== CARRUSEL HOME =====
function initHomeCarousel(){
  const track = document.getElementById("carTrack");
  const dotsWrap = document.getElementById("carDots");
  const prev = document.getElementById("carPrev");
  const next = document.getElementById("carNext");
  const root = document.getElementById("prodCarousel");

  if(!track || !dotsWrap || !prev || !next || !root) return;

  const slides = PRODUCTS.slice(0, 10);

  track.innerHTML = "";
  dotsWrap.innerHTML = "";

  slides.forEach((p, i) => {
    const slide = document.createElement("div");
    slide.className = "carSlide";
    slide.innerHTML = `
      <div class="carSlide__img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="carSlide__info">
        <h3>${p.name}</h3>
        <p>${p.plan} • ${categoryName(p.category)}</p>
        <div class="carSlide__actions">
          <a class="btn" href="producto.html?id=${encodeURIComponent(p.id)}">Ver producto</a>
          <a class="btn btn--ghost" href="categoria.html?c=${encodeURIComponent(p.category)}">Ver categoría</a>
        </div>
      </div>
    `;
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot";
    dot.type = "button";
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  let index = 0;
  let timer = null;
  const INTERVAL_MS = 1880;

  function update(){
    track.style.transform = `translateX(-${index * 100}%)`;
    [...dotsWrap.children].forEach((d, j) => d.classList.toggle("is-active", j === index));
  }

  function goTo(i){
    index = (i + slides.length) % slides.length;
    update();
  }

  function nextSlide(){ goTo(index + 1); }
  function prevSlide(){ goTo(index - 1); }

  function start(){
    stop();
    timer = setInterval(nextSlide, INTERVAL_MS);
  }
  function stop(){
    if(timer) clearInterval(timer);
    timer = null;
  }

  next.addEventListener("click", () => { nextSlide(); start(); });
  prev.addEventListener("click", () => { prevSlide(); start(); });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  let startX = 0;
  root.addEventListener("touchstart", (e) => startX = e.touches[0].clientX, {passive:true});
  root.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX;
    if(Math.abs(dx) > 40){
      dx < 0 ? nextSlide() : prevSlide();
      start();
    }
  }, {passive:true});

  update();
  start();
}
