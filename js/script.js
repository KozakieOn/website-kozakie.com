// Sélectionne toutes les sections
const sections = document.querySelectorAll('.section1');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.getElementById('closeBtn');

// Ajoute un événement sur chaque section
sections.forEach(section => {
  section.addEventListener('click', () => {
    // Récupère le contenu de la section
    const title = section.querySelector('h1').innerText;
    const text = section.querySelector('p').innerText;

    // Injecte dans la modal
    modalTitle.innerText = title;
    modalText.innerText = text;

    // Affiche la modal
    modal.style.display = 'flex';
  });
});

// Fermer la modal quand on clique sur le bouton X
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Fermer si on clique en dehors de la popup
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});