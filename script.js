document.addEventListener('DOMContentLoaded', () => {
  // Tahun footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Tutup menu mobile setelah salah satu tautan navigasi dipilih
  const navContent = document.getElementById('navContent');
  document.querySelectorAll('#mainNav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navContent.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navContent).hide();
      }
    });
  });

  // Filter kartu proyek
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle('active', item === button));
      projectItems.forEach(item => {
        item.classList.toggle('d-none', filter !== 'all' && item.dataset.category !== filter);
      });
    });
  });

  // Modal detail proyek
  const projectModal = document.getElementById('projectModal');
  document.querySelectorAll('.project-detail').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById('projectModalTitle').textContent = button.dataset.title;
      document.getElementById('projectModalDescription').textContent = button.dataset.description;
      bootstrap.Modal.getOrCreateInstance(projectModal).show();
    });
  });

  // Tombol kembali ke atas
  const backToTop = document.getElementById('backToTop');
  const updateBackToTop = () => backToTop.classList.toggle('show', window.scrollY > 450);
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});