// Локальные работы хранятся в assets/arts/. Для каждой указываются file, title, alt и при наличии author.
const artworks = [];

const gallery = document.querySelector('#gallery');
for (const { file, title, alt, author } of artworks) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  const image = document.createElement('img');
  const label = document.createElement('span');
  link.href = `assets/arts/${encodeURIComponent(file)}`;
  link.dataset.viewImage = '';
  link.dataset.caption = author ? `${title} · ${author}` : title;
  image.src = link.href;
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  label.textContent = link.dataset.caption;
  link.append(image, label);
  item.append(link);
  gallery.append(item);
}

if (artworks.length > 0) {
  gallery.hidden = false;
  document.querySelector('#archive-empty').hidden = true;
}

const imageDialog = document.querySelector('#image-dialog');
const imagePreview = document.querySelector('#image-preview');
const imageCaption = document.querySelector('#image-caption');
const galleryControls = imageDialog.querySelector('.dialog-actions');
const galleryLinks = [...gallery.querySelectorAll('[data-view-image]')];
let activeImage = -1;

function showImage(link) {
  imagePreview.src = link.href;
  imagePreview.alt = link.querySelector('img')?.alt || link.dataset.caption;
  imageCaption.textContent = link.dataset.caption;
  activeImage = galleryLinks.indexOf(link);
  galleryControls.hidden = activeImage < 0 || galleryLinks.length < 2;
}

function stepImage(direction) {
  if (galleryControls.hidden) return;
  const next = (activeImage + direction + galleryLinks.length) % galleryLinks.length;
  showImage(galleryLinks[next]);
}

if (typeof imageDialog.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-view-image]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showImage(link);
      imageDialog.showModal();
    });
  }

  imageDialog.addEventListener('click', (event) => {
    if (event.target === imageDialog) imageDialog.close();
    const direction = event.target.closest('[data-view-step]')?.dataset.viewStep;
    if (direction) stepImage(Number(direction));
  });
  imageDialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') stepImage(-1);
    if (event.key === 'ArrowRight') stepImage(1);
  });
}

const copyButton = document.querySelector('[data-copy-command]');
const command = document.querySelector('#admin-command');
const copyStatus = document.querySelector('#copy-status');
let copyTimer;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(command.textContent);
    copyButton.textContent = 'Скопировано';
    copyStatus.textContent = 'Команда скопирована';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(command);
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Команда выделена';
    copyStatus.textContent = 'Команда выделена для ручного копирования';
  }
  copyTimer = setTimeout(() => {
    copyButton.textContent = 'Скопировать';
    copyStatus.textContent = '';
  }, 2500);
});
