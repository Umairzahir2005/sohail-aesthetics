document.addEventListener('DOMContentLoaded', ()=>{
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img class="lightbox-img" alt="Procedure image">';
  document.body.appendChild(overlay);
  const imgEl = overlay.querySelector('.lightbox-img');
  const closeBtn = overlay.querySelector('.lightbox-close');

  function openLightbox(src, alt){
    imgEl.src = src;
    imgEl.alt = alt || '';
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    imgEl.src = '';
  }

  document.querySelectorAll('.procedure-image img').forEach(img => {
    img.addEventListener('click', (e) => {
      openLightbox(e.currentTarget.src, e.currentTarget.alt);
    });
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target === closeBtn) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
