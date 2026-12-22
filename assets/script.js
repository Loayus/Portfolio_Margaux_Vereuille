// Visionneuse : ouvre les images en grand (sans JavaScript, les liens mènent simplement à l'image).
const liens = [...document.querySelectorAll('a.zoom')];
const boite = document.querySelector('.visionneuse');

if (boite && boite.showModal) {
  const image = boite.querySelector('img');
  const legende = boite.querySelector('p');
  let serie = [];
  let index = 0;

  const afficher = (i) => {
    index = (i + serie.length) % serie.length;
    const vignette = serie[index].querySelector('img');
    image.src = serie[index].href;
    image.alt = vignette.alt;
    legende.textContent = vignette.alt;
  };

  liens.forEach((lien) => {
    lien.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      serie = [...lien.closest('section').querySelectorAll('a.zoom')];
      afficher(serie.indexOf(lien));
      boite.showModal();
    });
  });

  boite.querySelector('.fermer').addEventListener('click', () => boite.close());
  boite.querySelector('.prec').addEventListener('click', () => afficher(index - 1));
  boite.querySelector('.suiv').addEventListener('click', () => afficher(index + 1));
  boite.addEventListener('click', (e) => { if (!e.target.closest('button')) boite.close(); });
  boite.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') afficher(index - 1);
    if (e.key === 'ArrowRight') afficher(index + 1);
  });
}

// Rail : signale le projet en cours de lecture.
const reperes = new Map(
  [...document.querySelectorAll('.rail ol a')].map((a) => [a.hash.slice(1), a])
);
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach(({ target, isIntersecting }) => {
    const lien = reperes.get(target.id);
    if (isIntersecting) lien.setAttribute('aria-current', 'true');
    else lien.removeAttribute('aria-current');
  });
}, { rootMargin: '-50% 0px -50% 0px' });
reperes.forEach((_, id) => observateur.observe(document.getElementById(id)));
