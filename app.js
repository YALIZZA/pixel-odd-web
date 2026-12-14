const WHATSAPP_NUMBER = "573043889826";

const heroSlides = [
  {
    src: "img/hero-macrame.jpg",
    alt: "Bolsos y piezas tejidas en macramé de Pixel.odd",
    caption: "Lanzamiento de temporada · Bolsos en macramé y accesorios artesanales"
  },
  {
    src: "img/cat-joyeria.jpg",
    alt: "Collares y piezas de joyería artesanal de Pixel.odd",
    caption: "Colección Joyería · Piedras naturales, cuentas y ensambles a mano"
  }
];

const productos = [
  {
    id: 1,
    name: "Bolso Nudo Natural",
    category: "Bolsos",
    technique: "Macramé",
    price: 125000,
    img: "img/bolso-nudo-natural.jpg",
    description: "Bolso artesanal tejido a mano con nudos de macramé y asa circular, ideal para looks orgánicos y de diario.",
    materials: "Cordón de algodón trenzado y argolla de madera",
    measurements: "28 cm de ancho × 24 cm de alto aprox."
  },
  {
    id: 2,
    name: "Collar Órbita",
    category: "Joyería",
    technique: "Joyería",
    price: 68000,
    img: "img/collar-orbita.jpg",
    description: "Diseño en cuentas y piedras naturales con ritmo cromático equilibrado para destacar prendas neutras.",
    materials: "Piedras naturales, cuentas seleccionadas y cierre metálico",
    measurements: "46 cm de largo ajustable"
  },
  {
    id: 3,
    name: "Bolso Chispa",
    category: "Bolsos",
    technique: "Pepitas",
    price: 145000,
    img: "img/bolso-chispa.jpg",
    description: "Pieza estructurada y luminosa elaborada cuenta a cuenta con brillo y textura de alto impacto visual.",
    materials: "Mostacilla / pepitas de vidrio y herrajes resistentes",
    measurements: "22 cm de ancho × 15 cm de alto aprox."
  },
  {
    id: 4,
    name: "Aretes Aurora",
    category: "Joyería",
    technique: "Joyería",
    price: 45000,
    img: "img/aretes-aurora.jpg",
    description: "Aretes ligeros con movimiento delicado, pensados para aportar color y frescura en cualquier ocasión.",
    materials: "Piedra natural, cuentas y gancho hipoalergénico",
    measurements: "5.5 cm de largo aprox."
  },
  {
    id: 5,
    name: "Bolso Malla Brisa",
    category: "Bolsos",
    technique: "Malla",
    price: 110000,
    img: "img/cat-bolsos.jpg",
    description: "Bolso tejido en malla artesanal, flexible y versátil para planes casuales o escapadas de fin de semana.",
    materials: "Hilo textil resistente tejido a mano",
    measurements: "32 cm de ancho × 29 cm de alto aprox."
  },
  {
    id: 6,
    name: "Dije Píxel Retro",
    category: "Joyería",
    technique: "Pepitas",
    price: 38000,
    img: "img/galeria-pixel.jpg",
    description: "Accesorio de inspiración píxel hecho a mano con estética lúdica y alternativa, fiel al universo Pixel.odd.",
    materials: "Cuentas termofusionadas y argolla metálica",
    measurements: "6 cm × 6 cm aprox."
  }
];

function formatearCOP(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);
}

function crearUrlWhatsApp(producto) {
  const mensaje = `Hola Pixel.odd, me gustaría cotizar o consultar disponibilidad de: ${producto.name} (${formatearCOP(producto.price)}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function renderizarProductos(lista) {
  const contenedor = document.getElementById("grid-productos");
  if (!contenedor) return;

  if (!lista.length) {
    contenedor.innerHTML = `<p>No encontramos piezas con esos filtros. Prueba limpiarlos para ver todo el catálogo.</p>`;
    return;
  }

  contenedor.innerHTML = lista.map((prod) => {
    const tecnica = prod.technique || prod.category || "Hecho a mano";
    return `
      <article class="tarjeta-producto">
        <img src="${prod.img || prod.image || "img/cat-joyeria.jpg"}" alt="${prod.name}" loading="lazy">
        <div class="tarjeta-producto__meta">${prod.category} · ${tecnica}</div>
        <h3 class="tarjeta-producto__titulo">${prod.name}</h3>
        <div class="tarjeta-producto__precio">${formatearCOP(prod.price)}</div>
        <button type="button" class="btn-primario" data-ver-detalle="${prod.id}">
          Ver detalles
        </button>
      </article>
    `;
  }).join("");
}

function aplicarFiltros() {
  const cat = document.getElementById("filtro-categoria")?.value || "todas";
  const tec = document.getElementById("filtro-tecnica")?.value || "todas";
  const precioMax = document.getElementById("filtro-precio")?.value || "sin-limite";

  const filtrados = productos.filter((prod) => {
    const coincideCat = cat === "todas" || (prod.category || "").toLowerCase().includes(cat.toLowerCase());
    const textoTecnica = `${prod.technique || ""} ${prod.category || ""} ${prod.description || ""}`.toLowerCase();
    const coincideTec = tec === "todas" || textoTecnica.includes(tec.toLowerCase());
    const coincidePrecio = precioMax === "sin-limite" || Number(prod.price) <= Number(precioMax);
    return coincideCat && coincideTec && coincidePrecio;
  });

  renderizarProductos(filtrados);
}

function abrirDetalle(idProducto) {
  const prod = productos.find((item) => String(item.id) === String(idProducto));
  const modal = document.getElementById("modal-detalle");
  const cuerpo = document.getElementById("contenido-detalle");
  if (!prod || !modal || !cuerpo) return;

  cuerpo.innerHTML = `
    <img src="${prod.img || prod.image || "img/cat-joyeria.jpg"}" alt="${prod.name}" style="width:100%;max-height:280px;object-fit:cover;border-radius:8px;margin-bottom:1rem;">
    <h3>${prod.name}</h3>
    <p><strong>Precio:</strong> ${formatearCOP(prod.price)}</p>
    <p>${prod.description || "Pieza artesanal elaborada a mano con dedicación."}</p>
    <p><strong>Materiales:</strong> ${prod.materials || "Materiales artesanales seleccionados"}</p>
    <p><strong>Medidas:</strong> ${prod.measurements || "Consultar medida o personalización"}</p>
    <a class="btn-primario" href="${crearUrlWhatsApp(prod)}" target="_blank" rel="noopener noreferrer">
      Comprar / Cotizar por WhatsApp
    </a>
  `;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  }
}

// Slider Hero
let slideIndex = 0;
const heroSlideImg = document.getElementById("heroSlideImg");
const heroSlideCaption = document.getElementById("heroSlideCaption");

function renderSlide(idx) {
  const slide = heroSlides[idx];
  if (!slide || !heroSlideImg || !heroSlideCaption) return;
  heroSlideImg.src = slide.src;
  heroSlideImg.alt = slide.alt;
  heroSlideCaption.textContent = slide.caption;
}

document.getElementById("prevSlide")?.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + heroSlides.length) % heroSlides.length;
  renderSlide(slideIndex);
});

document.getElementById("nextSlide")?.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % heroSlides.length;
  renderSlide(slideIndex);
});

document.addEventListener("DOMContentLoaded", () => {
  renderizarProductos(productos);

  ["filtro-categoria", "filtro-tecnica", "filtro-precio"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", aplicarFiltros);
  });

  document.getElementById("btn-limpiar-filtros")?.addEventListener("click", () => {
    ["filtro-categoria", "filtro-tecnica", "filtro-precio"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = id === "filtro-precio" ? "sin-limite" : "todas";
    });
    aplicarFiltros();
  });

  document.querySelectorAll(".filter-jump").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectCat = document.getElementById("filtro-categoria");
      if (selectCat) {
        selectCat.value = btn.dataset.category;
        aplicarFiltros();
      }
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("grid-productos")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ver-detalle]");
    if (btn) abrirDetalle(btn.getAttribute("data-ver-detalle"));
  });

  document.getElementById("cerrar-modal")?.addEventListener("click", () => {
    document.getElementById("modal-detalle")?.close();
  });

  // Formulario de contacto
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const nombre = data.get("nombre");
    const correo = data.get("correo");
    const mensaje = data.get("mensaje");

    const text = encodeURIComponent(
      `Hola Pixel.odd, soy ${nombre} (${correo}). Mensaje: ${mensaje}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    if (formStatus) formStatus.textContent = "Se abrió WhatsApp con tu mensaje listo para enviar.";
    contactForm.reset();
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.querySelector(".main-nav");

  menuToggle?.addEventListener("click", () => {
    mainNav?.classList.toggle("open");
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });
});
