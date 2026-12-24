// Mobile menu: open and close
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Service cards: show or hide details
document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    details.hidden = !details.hidden;
    button.setAttribute('aria-expanded', !details.hidden);
    button.textContent = details.hidden ? 'Details' : 'Hide details';
  });
});

// Copy email (helpful if no email app opens)
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('jmbtech1.0@gmail.com');
    status.textContent = 'Email copied.';
  } catch {
    status.textContent = 'Could not copy. Please type: jmbtech1.0@gmail.com';
  }
});

// Back-to-top button appears after scrolling down
const toTop = document.querySelector('#to-top');
window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 400; });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

// Current year in the footer
document.querySelector('#year').textContent = new Date().getFullYear();
