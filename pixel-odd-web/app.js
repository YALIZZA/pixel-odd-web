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

const products = [
  {
    id: 1,
    name: "Bolso Nudo Natural",
    category: "Bolsos",
    technique: "Macramé",
    price: 125000,
    image: "img/bolso-nudo-natural.jpg",
    description: "Bolso artesanal tejido a mano con nudos de macramé y asa circular, ideal para looks orgánicos y de diario.",
    materials: "Cordón de algodón trenzado y argolla de madera",
    measures: "28 cm de ancho × 24 cm de alto aprox."
  },
  {
    id: 2,
    name: "Collar Órbita",
    category: "Joyería",
    technique: "Ensamble de joyas",
    price: 68000,
    image: "img/collar-orbita.jpg",
    description: "Diseño en cuentas y piedras naturales con ritmo cromático equilibrado para destacar prendas neutras.",
    materials: "Piedras naturales, cuentas seleccionadas y cierre metálico",
    measures: "46 cm de largo ajustable"
  },
  {
    id: 3,
    name: "Bolso Chispa",
    category: "Bolsos",
    technique: "Ensamble de pepitas",
    price: 145000,
    image: "img/bolso-chispa.jpg",
    description: "Pieza estructurada y luminosa elaborada cuenta a cuenta con brillo y textura de alto impacto visual.",
    materials: "Mostacilla / pepitas de vidrio y herrajes resistentes",
    measures: "22 cm de ancho × 15 cm de alto aprox."
  },
  {
    id: 4,
    name: "Aretes Aurora",
    category: "Joyería",
    technique: "Ensamble de joyas",
    price: 45000,
    image: "img/aretes-aurora.jpg",
    description: "Aretes ligeros con movimiento delicado, pensados para aportar color y frescura en cualquier ocasión.",
    materials: "Piedra natural, cuentas y gancho hipoalergénico",
    measures: "5.5 cm de largo aprox."
  },
  {
    id: 5,
    name: "Bolso Malla Brisa",
    category: "Bolsos",
    technique: "Tejido en malla",
    price: 110000,
    image: "img/cat-bolsos.jpg",
    description: "Bolso tejido en malla artesanal, flexible y versátil para planes casuales o escapadas de fin de semana.",
    materials: "Hilo textil resistente tejido a mano",
    measures: "32 cm de ancho × 29 cm de alto aprox."
  },
  {
    id: 6,
    name: "Dije Píxel Retro",
    category: "Joyería",
    technique: "Arte píxel",
    price: 38000,
    image: "img/galeria-pixel.jpg",
    description: "Accesorio de inspiración píxel hecho a mano con estética lúdica y alternativa, fiel al universo Pixel.odd.",
    materials: "Cuentas termofusionadas y argolla metálica",
    measures: "6 cm × 6 cm aprox."
  }
];

function formatCOP(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);
}

// Slider Hero
let slideIndex = 0;
const heroSlideImg = document.getElementById("heroSlideImg");
const heroSlideCaption = document.getElementById("heroSlideCaption");

function renderSlide(idx) {
  const slide = heroSlides[idx];
  heroSlideImg.src = slide.src;
  heroSlideImg.alt = slide.alt;
  heroSlideCaption.textContent = slide.caption;
}

document.getElementById("prevSlide").addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + heroSlides.length) % heroSlides.length;
  renderSlide(slideIndex);
});

document.getElementById("nextSlide").addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % heroSlides.length;
  renderSlide(slideIndex);
});

// Filtros y catálogo
const productsGrid = document.getElementById("productsGrid");
const techniqueFilter = document.getElementById("techniqueFilter");
const priceFilter = document.getElementById("priceFilter");
const filterChips = document.querySelectorAll(".filter-chip");

let activeCategory = "all";

function matchesPrice(price, range) {
  if (range === "low") return price <= 70000;
  if (range === "mid") return price > 70000 && price <= 130000;
  if (range === "high") return price > 130000;
  return true;
}

function renderProducts() {
  const tech = techniqueFilter.value;
  const priceRange = priceFilter.value;

  const filtered = products.filter((item) => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchTech = tech === "all" || item.technique === tech;
    const matchPrice = matchesPrice(item.price, priceRange);
    return matchCat && matchTech && matchPrice;
  });

  if (!filtered.length) {
    productsGrid.innerHTML = `<p>No encontramos piezas con ese filtro. Intenta cambiar la selección.</p>`;
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <img src="${item.image}" alt="${item.name}" />
        <div class="product-body">
          <span class="product-meta">${item.category}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-technique">${item.technique}</p>
          <div class="product-footer">
            <span class="product-price">${formatCOP(item.price)}</span>
            <button type="button" class="detail-btn" data-id="${item.id}">Ver detalles ↗</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function setCategory(cat) {
  activeCategory = cat;
  filterChips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filterCategory === cat);
  });
  renderProducts();
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => setCategory(chip.dataset.filterCategory));
});

document.querySelectorAll(".filter-jump").forEach((btn) => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category);
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  });
});

techniqueFilter.addEventListener("change", renderProducts);
priceFilter.addEventListener("change", renderProducts);

// Modal de detalle
const modal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModal");

function openProductModal(productId) {
  const item = products.find((p) => p.id === Number(productId));
  if (!item) return;

  document.getElementById("modalImg").src = item.image;
  document.getElementById("modalImg").alt = item.name;
  document.getElementById("modalCategory").textContent = item.category;
  document.getElementById("modalTitle").textContent = item.name;
  document.getElementById("modalPrice").textContent = formatCOP(item.price);
  document.getElementById("modalDesc").textContent = item.description;
  document.getElementById("modalTechnique").textContent = item.technique;
  document.getElementById("modalMaterials").textContent = item.materials;
  document.getElementById("modalMeasures").textContent = item.measures;

  const msg = encodeURIComponent(
    `Hola Pixel.odd, me gustaría consultar o cotizar "${item.name}" (${formatCOP(item.price)}).`
  );
  document.getElementById("modalWhatsappBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

productsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".detail-btn");
  if (btn) openProductModal(btn.dataset.id);
});

closeModalBtn.addEventListener("click", closeProductModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProductModal();
});

// Formulario de contacto
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const nombre = data.get("nombre");
  const correo = data.get("correo");
  const mensaje = data.get("mensaje");

  const text = encodeURIComponent(
    `Hola Pixel.odd, soy ${nombre} (${correo}). Mensaje: ${mensaje}`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Se abrió WhatsApp con tu mensaje listo para enviar.";
  contactForm.reset();
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

renderProducts();