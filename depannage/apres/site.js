// Menu du telephone
const bouton = document.querySelector('#bouton-menu');
bouton.addEventListener('click', () => document.querySelector('#nav').classList.toggle('ouvert'));

// Formulaire de rendez-vous
document.querySelector('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.querySelector('#ok').hidden = false;
});
