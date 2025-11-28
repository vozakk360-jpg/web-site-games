document.addEventListener('DOMContentLoaded', () => {
  const current = location.pathname.split('/').slice(-1)[0] || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
    }
  });
});