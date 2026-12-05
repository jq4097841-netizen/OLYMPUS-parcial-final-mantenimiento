// OLYMPUS — interacciones de la landing page

// 1. Abrir y cerrar el menú de navegación en dispositivos móviles.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  });
});

// 2. Filtrar los productos según su categoría.
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", String(item === button));
    });
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches = selectedCategory === "todos" || card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});

// 3. Desplegar preguntas frecuentes.
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const currentItem = question.closest(".faq-item");
    const willOpen = !currentItem.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (willOpen) {
      currentItem.classList.add("open");
      question.setAttribute("aria-expanded", "true");
    }
  });
});

// 4. Validar el formulario de contacto sin simular un envío al servidor.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    formFeedback.textContent = "Escribe un nombre de al menos 2 caracteres.";
    contactForm.elements.name.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    formFeedback.textContent = "Escribe un correo electrónico válido.";
    contactForm.elements.email.focus();
    return;
  }
  if (message.length < 10) {
    formFeedback.textContent = "Cuéntanos un poco más: el mensaje debe tener al menos 10 caracteres.";
    contactForm.elements.message.focus();
    return;
  }

  const whatsappNumber = "573245561213"; // Número de la tienda con indicativo, sin + ni espacios.
  if (!/^\d{8,15}$/.test(whatsappNumber)) {
    formFeedback.textContent = "El número de WhatsApp de la tienda aún no está configurado.";
    return;
  }
  const text = `Hola OLYMPUS, soy ${name}.\nCorreo: ${email}\nConsulta: ${message}`;
  formFeedback.textContent = "Confirma el envío en WhatsApp.";
  window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
});

// 5. Mostrar el año vigente automáticamente.
document.getElementById("year").textContent = new Date().getFullYear();

// Visor accesible para fotografías de cualquier categoría.
const viewer = document.getElementById('photoViewer');
const largePhoto = document.getElementById('largePhoto');
let photos = [], photoIndex = 0, opener;
function showPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  const url = getComputedStyle(photo).backgroundImage.match(/^url\(["']?(.*?)["']?\)$/);
  if (!url) return;
  largePhoto.src = url[1];
  largePhoto.alt = photo.dataset.caption || photo.getAttribute('aria-label') || 'Camiseta';
  document.getElementById('photoCaption').textContent = largePhoto.alt;
  document.getElementById('prevPhoto').hidden = photos.length < 2;
  document.getElementById('nextPhoto').hidden = photos.length < 2;
}
document.getElementById('productGrid').addEventListener('click', event => {
  const photo = event.target.closest('.zoom-photo');
  if (!photo) return;
  opener = photo;
  photos = [...photo.closest('.product-card').querySelectorAll('.zoom-photo')];
  showPhoto(photos.indexOf(photo));
  viewer.showModal();
});
document.getElementById('closePhoto').addEventListener('click', () => viewer.close());
document.getElementById('prevPhoto').addEventListener('click', () => showPhoto(photoIndex - 1));
document.getElementById('nextPhoto').addEventListener('click', () => showPhoto(photoIndex + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
});
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => opener?.focus());

// Solicitud individual: prepara el mensaje sin afirmar que se ha enviado.
document.getElementById('productGrid').addEventListener('click', event => {
  const button = event.target.closest('.order-button');
  if (!button) return;
  const card = button.closest('.product-card');
  const name = card.querySelector('h3').textContent.trim();
  const price = card.querySelector('.product-info strong').textContent.trim();
  const message = `Hola, OLYMPUS. Estoy interesado en la camiseta ${name} de ${price}. Quisiera conocer las tallas disponibles.`;
  window.location.href = `https://wa.me/573245561213?text=${encodeURIComponent(message)}`;
});
