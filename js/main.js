(() => {
  'use strict';

  const modal = document.getElementById('media-modal');
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalVideo = document.getElementById('modal-video');
  const modalTitle = document.getElementById('modal-title');

  // Flechas de navegación del modal
  const modalPrev = document.createElement('button');
  modalPrev.className = 'modal-nav modal-prev';
  modalPrev.setAttribute('aria-label', 'Imagen anterior');
  modalPrev.innerHTML = '‹';

  const modalNext = document.createElement('button');
  modalNext.className = 'modal-nav modal-next';
  modalNext.setAttribute('aria-label', 'Siguiente imagen');
  modalNext.innerHTML = '›';

  const modalContent = document.querySelector('.modal-content');

  const images = [
    { src: 'home.png', title: 'Inicio / Home' },
    { src: 'login.png', title: 'Inicio de sesión' },
    { src: 'dashboard-list.png', title: 'Panel / Dashboard' },
    { src: 'inventory-list.png', title: 'Inventario de repuestos' },
    { src: 'products-list.png', title: 'Productos / Repuestos' },
    { src: 'categories-list.png', title: 'Categorías' },
    { src: 'purchases-list.png', title: 'Compras' },
    { src: 'cash-register-list.png', title: 'Caja' },
    { src: 'clients-list.png', title: 'Clientes' },
    { src: 'quotations-list.png', title: 'Cotizaciones' },
    { src: 'purchase-orders-list.png', title: 'Órdenes de compra' },
    { src: 'combos-list.png', title: 'Combos' },
    { src: 'credit-list.png', title: 'Créditos' },
    { src: 'profile-list.png', title: 'Perfil de mecánico' },
    { src: 'reports-list.png', title: 'Reportes' }
  ];

  const videos = [
    { src: 'promo.mp4', title: 'Promo del sistema de taller', poster: 'images/home.png' },
    { src: 'promo-sin-bgm.mp4', title: 'Promo (sin música)', poster: 'images/home.png' },
    { src: 'promo-sinvoz.mp4', title: 'Promo (sin voz)', poster: 'images/home.png' },
    { src: 'demo-gestion-taller.mp4', title: 'Gestión de taller', poster: 'images/dashboard-list.png' },
    { src: 'explicativo-ciclo-orden-final.mp4', title: 'Ciclo de orden de servicio', poster: 'images/dashboard-list.png' },
    { src: 'explicativo-inventario-final.mp4', title: 'Gestión de inventario', poster: 'images/inventory-list.png' },
    { src: 'explicativo-recepcion-orden-final.mp4', title: 'Recepción de orden', poster: 'images/cash-register-list.png' }
  ];

  // Imágenes de la app (para el modal con flechas)
  const appImages = [
    { src: 'images/app/01-login.png', title: 'Pantalla de inicio de sesión' },
    { src: 'images/app/02-inicio.png', title: 'Inicio: estado del mecánico y botones de cambio' },
    { src: 'images/app/03-ordenes.png', title: 'Órdenes asignadas al mecánico' },
    { src: 'images/app/04-recepcion.png', title: 'Recepción: formulario de captura del vehículo' },
    { src: 'images/app/05-perfil.png', title: 'Perfil: datos, credenciales y contraseña local' },
    { src: 'images/app/06-configuracion.png', title: 'Configuración: tema, URL de la API y actualizar app' }
  ];

  // Estado del modal
  let currentCollection = null; // 'gallery' | 'app' | null
  let currentIndex = 0;

  function buildGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    galleryGrid.innerHTML = images.map(item => `
      <article class="gallery-card" role="button" tabindex="0" aria-label="Ver ${item.title}">
        <div class="gallery-thumb" style="background-image: url('images/${item.src}');"></div>
        <svg class="icon gallery-icon"><use href="icons/workshop-pack.svg#camera"/></svg>
        <p class="gallery-label" style="margin-top: 8px; font-size: 0.9rem; text-align: center; color: var(--color-text-secondary);">${item.title}</p>
      </article>
    `).join('');

    galleryGrid.querySelectorAll('.gallery-card').forEach((card, index) => {
      const item = images[index];
      const open = () => openMedia('image', `images/${item.src}`, item.title, 'gallery', index);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
  }

  function buildVideos() {
    const videosGrid = document.getElementById('videos-grid');
    if (!videosGrid) return;
    videosGrid.innerHTML = videos.map(item => `
      <article class="gallery-card" role="button" tabindex="0" aria-label="Ver ${item.title}">
        <div class="gallery-thumb" style="background-image: url('${item.poster}');"></div>
        <svg class="icon gallery-icon"><use href="icons/workshop-pack.svg#sale"/></svg>
        <p class="gallery-label" style="margin-top: 8px; font-size: 0.9rem; text-align: center; color: var(--color-text-secondary);">${item.title}</p>
      </article>
    `).join('');

    videosGrid.querySelectorAll('.gallery-card').forEach((card, index) => {
      const item = videos[index];
      const open = () => openMedia('video', item.src, item.title, item.poster);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
  }

  function initAppGallery() {
    const figures = document.querySelectorAll('.app-figure');
    figures.forEach((figure, index) => {
      const open = () => {
        const src = figure.getAttribute('data-src');
        const title = figure.getAttribute('data-title');
        openMedia('image', src, title, 'app', index);
      };
      figure.addEventListener('click', open);
      figure.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
      figure.setAttribute('role', 'button');
      figure.setAttribute('tabindex', '0');
      figure.setAttribute('aria-label', `Ver ${figure.getAttribute('data-title')}`);
    });
  }

  function openMedia(type, src, title, collection, index) {
    if (!modal) return;

    // Ocultar navegación por defecto
    modalPrev.style.display = 'none';
    modalNext.style.display = 'none';

    modalImg.style.display = 'none';
    modalVideo.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';

    modalTitle.textContent = title;

    // Guardar colección actual para navegación
    currentCollection = collection;
    currentIndex = index != null ? index : 0;

    if (type === 'image') {
      modalImg.src = src;
      modalImg.style.display = 'block';

      // Mostrar flechas para colecciones de imágenes (galería y app)
      if (collection === 'gallery' || collection === 'app') {
        modalPrev.style.display = 'flex';
        modalNext.style.display = 'flex';
      }
    } else {
      modalVideo.src = `videos/${src}`;
      modalVideo.style.display = 'block';
    }

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('shown');
    document.body.style.overflow = 'hidden';
  }

  function goToModalImage(offset) {
    if (!modal || !currentCollection) return;
    let nextIndex;
    if (currentCollection === 'app') {
      nextIndex = (currentIndex + offset + appImages.length) % appImages.length;
      const item = appImages[nextIndex];
      openMedia('image', item.src, item.title, 'app', nextIndex);
    } else if (currentCollection === 'gallery') {
      nextIndex = (currentIndex + offset + images.length) % images.length;
      const item = images[nextIndex];
      openMedia('image', `images/${item.src}`, item.title, 'gallery', nextIndex);
    }
  }

  function closeMedia() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('shown');
    modalImg.style.display = 'none';
    modalVideo.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
    modalPrev.style.display = 'none';
    modalNext.style.display = 'none';
    currentCollection = null;
    currentIndex = 0;
    document.body.style.overflow = '';
  }

  function initModal() {
    if (!modal) return;

    // Insertar flechas dentro del modal-content
    modalContent.insertBefore(modalPrev, modalContent.firstChild);
    modalContent.insertBefore(modalNext, modalContent.firstChild);

    modalClose.addEventListener('click', closeMedia);
    modalOverlay.addEventListener('click', closeMedia);
    modalPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      goToModalImage(-1);
    });
    modalNext.addEventListener('click', (e) => {
      e.stopPropagation();
      goToModalImage(1);
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeMedia();
    });
    document.addEventListener('keydown', (e) => {
      if (modal.getAttribute('aria-hidden') === 'false') {
        if (e.key === 'Escape') closeMedia();
        if (e.key === 'ArrowLeft') goToModalImage(-1);
        if (e.key === 'ArrowRight') goToModalImage(1);
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '64px';
      nav.style.right = '20px';
      nav.style.background = '#fff';
      nav.style.border = '1px solid var(--color-border)';
      nav.style.borderRadius = 'var(--radius-md)';
      nav.style.padding = '16px';
      nav.style.gap = '16px';
      nav.style.boxShadow = 'var(--shadow-md)';
      nav.style.zIndex = '60';
      nav.style.width = '200px';
    });
  }

  function initContactForm() {
    const form = document.querySelector('.contact-form');
    const ok = document.querySelector('.form-ok');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      const body = `Hola, me interesa el Workshop Management (App Android para taller mecánico).\n\nNombre: ${name}\nCorreo: ${email}\nMensaje: ${message}`;
      const mailto = `mailto:joseesteves199930@gmail.com?subject=Interesado en Workshop Management Android&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (ok) {
        ok.style.display = 'block';
        form.reset();
        setTimeout(() => { ok.style.display = 'none'; }, 6000);
      }
    });
  }

  buildGallery();
  buildVideos();
  initAppGallery();
  initModal();
  initMobileMenu();
  initContactForm();
})();
