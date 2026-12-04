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

  formFeedback.textContent = "¡Validación correcta! Tus datos están completos. Este formulario aún no envía información; configura un servicio de recepción para habilitarlo.";
  contactForm.reset();
});

// 5. Mostrar el año vigente automáticamente.
document.getElementById("year").textContent = new Date().getFullYear();
