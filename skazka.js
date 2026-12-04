const cityButtons = document.querySelectorAll('[data-city]');
let city = 'spb';
function setCity(value) {
  city = value;
  cityButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.city === city)));
  document.querySelectorAll('.price').forEach(price => { price.textContent = `от ${price.dataset[city]} ₽`; });
}
cityButtons.forEach(button => button.addEventListener('click', () => setCity(button.dataset.city)));
const dialog = document.querySelector('#booking');
const form = document.querySelector('#booking-form');
const result = document.querySelector('#message-result');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  form.elements.program.value = button.dataset.book;
  form.elements.city.value = city;
  form.hidden = false;
  result.hidden = true;
  dialog.showModal();
}));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if(event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const date = data.get('date');
  const formattedDate = date ? new Date(`${date}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : 'хотим уточнить свободные даты';
  document.querySelector('#ready-message').value = `Здравствуйте, Юлия и Игорь! Хотим пригласить «Ту самую сказку».\n\nПрограмма: ${data.get('program')}.\nГород: ${data.get('city') === 'spb' ? 'Санкт-Петербург' : 'Пермь'}.\nДата: ${formattedDate}\n${data.get('details').trim() ? `\nО празднике: ${data.get('details').trim()}\n` : ''}\nПодскажите, пожалуйста, свободное время и точную стоимость.`;
  form.hidden = true;
  result.hidden = false;
  document.querySelector('#copy-status').textContent = 'Скопируйте текст и отправьте в сообщения сообщества. Заявка пока не отправлена.';
});
document.querySelector('#edit-message').addEventListener('click', () => { result.hidden = true; form.hidden = false; });
document.querySelector('#copy-message').addEventListener('click', async () => {
  const message = document.querySelector('#ready-message');
  try { await navigator.clipboard.writeText(message.value); document.querySelector('#copy-status').textContent = 'Текст скопирован. Откройте ВКонтакте и отправьте его нам в сообщения.'; }
  catch { message.focus(); message.select(); document.querySelector('#copy-status').textContent = 'Выделили сообщение. Скопируйте его вручную и отправьте нам во ВКонтакте.'; }
});

const galleryItems = [...document.querySelectorAll('.gallery-item')];
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const showAllButton = document.querySelector('#show-all-photos');
const viewer = document.querySelector('#photo-viewer');
const viewerImage = document.querySelector('#viewer-image');
let category = 'all';
let expanded = false;
let currentPhoto = 0;
let matchingPhotos = galleryItems;
function renderGallery() {
  matchingPhotos = galleryItems.filter(item => category === 'all' || item.dataset.category === category);
  galleryItems.forEach(item => { item.hidden = !matchingPhotos.includes(item) || (!expanded && matchingPhotos.indexOf(item) >= 6); });
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  showAllButton.hidden = expanded || matchingPhotos.length <= 6;
  document.querySelector('#gallery-count').textContent = `Показано ${expanded ? matchingPhotos.length : Math.min(6, matchingPhotos.length)} из ${matchingPhotos.length} фотографий`;
}
function showPhoto(index) {
  currentPhoto = (index + matchingPhotos.length) % matchingPhotos.length;
  const item = matchingPhotos[currentPhoto];
  viewerImage.src = item.dataset.photo;
  viewerImage.alt = item.querySelector('img').alt;
  document.querySelector('#viewer-caption').textContent = viewerImage.alt;
  document.querySelector('#viewer-counter').textContent = `${currentPhoto + 1} / ${matchingPhotos.length}`;
}
filterButtons.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; expanded = false; renderGallery(); }));
showAllButton.addEventListener('click', () => { expanded = true; renderGallery(); });
galleryItems.forEach(item => item.addEventListener('click', () => { showPhoto(matchingPhotos.indexOf(item)); viewer.showModal(); }));
document.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
document.querySelector('.viewer-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.querySelector('.viewer-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
viewer.addEventListener('keydown', event => {
  if(event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(currentPhoto - 1); }
  if(event.key === 'ArrowRight') { event.preventDefault(); showPhoto(currentPhoto + 1); }
});
viewer.addEventListener('click', event => { if(event.target === viewer) viewer.close(); });
let touchStartX;
viewerImage.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, {passive:true});
viewerImage.addEventListener('touchend', event => { const distance = event.changedTouches[0].clientX - touchStartX; if(Math.abs(distance) > 50) showPhoto(currentPhoto + (distance < 0 ? 1 : -1)); }, {passive:true});
renderGallery();
