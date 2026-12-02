const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.querySelector('.close-lightbox');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    galleryItems.forEach((item) => {
      const shouldShow = filter === 'all' || item.classList.contains(filter);
      item.classList.toggle('hidden', !shouldShow);
    });
  });
});

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImage.src = img.src;
    lightbox.classList.add('active');
  });
});

closeLightbox?.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.classList.remove('active');
});
