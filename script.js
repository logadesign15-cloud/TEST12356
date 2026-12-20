// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
});

// Enquiry form -> opens WhatsApp with the details filled in
// TODO: change this to your real WhatsApp number (country code, no + or spaces)
const WHATSAPP_NUMBER = '60123456789';
document.getElementById('enquiry').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    'Hello CYBERON Humanoid System,',
    'Name: ' + f.get('name'),
    'Event type: ' + f.get('type'),
    'Event date: ' + (f.get('date') || 'Not decided yet'),
    'Details: ' + (f.get('msg') || '-')
  ].join('\n');
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
});
