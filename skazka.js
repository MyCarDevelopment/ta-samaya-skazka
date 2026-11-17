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
