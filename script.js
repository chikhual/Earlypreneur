// Menú móvil
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-label',
      navMenu.classList.contains('open') ? 'Cerrar menú' : 'Abrir menú'
    );
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

// Formulario de contacto (solo previene envío y muestra mensaje)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias! Por ahora esto es solo una demo. En un proyecto real conectarías este formulario a un backend o servicio de email.');
  });
}
