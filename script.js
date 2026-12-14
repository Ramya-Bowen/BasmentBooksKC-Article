// Navigation menu
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Keep photo placeholders visible until you supply real original photos.
document.querySelectorAll('.feature-photo img, .gallery-item img').forEach(img => {
  const markMissing = () => img.classList.add('is-missing');
  img.addEventListener('error', markMissing);
  if (img.complete && img.naturalWidth === 0) markMissing();
});

// Open original gallery photos in a keyboard-accessible lightbox.
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
function openPhoto(figure) {
  const img = figure.querySelector('img');
  if (!img || img.classList.contains('is-missing') || img.naturalWidth === 0) return;
  lightboxImage.src = img.currentSrc || img.src;
  lightboxImage.alt = img.alt;
  lightboxCaption.textContent = figure.querySelector('figcaption')?.innerText.replace(/\n/g, ' — ') || '';
  lightbox.showModal();
}
document.querySelectorAll('.gallery-item').forEach(figure => {
  figure.setAttribute('role', 'button');
  figure.setAttribute('aria-label', `Enlarge photo: ${figure.querySelector('strong')?.textContent || 'Gallery image'}`);
  figure.addEventListener('click', () => openPhoto(figure));
  figure.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPhoto(figure); }
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

// Hide the coming-soon text if the actual podcast audio exists.
const podcast = document.getElementById('podcast-audio');
const notice = document.getElementById('audio-notice');
podcast.addEventListener('loadedmetadata', () => { notice.hidden = true; });
podcast.addEventListener('error', () => { notice.hidden = false; });
