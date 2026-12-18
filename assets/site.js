{
  // Filtre par rubrique sur l'accueil, sans recharger (les liens restent de vraies pages pour les moteurs de recherche)
  const grille = document.getElementById('grille');
  const puces = document.querySelectorAll('#projets .puces a');
  if (grille && puces.length) {
    const appliquer = r => {
      puces.forEach(a => a.toggleAttribute('aria-current', a.dataset.filtre === r));
      grille.querySelectorAll('.carte').forEach(c => { c.hidden = r !== 'tout' && !c.dataset.rub.split(' ').includes(r); });
    };
    puces.forEach(a => a.addEventListener('click', ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault(); appliquer(a.dataset.filtre);
      history.replaceState(null, '', a.dataset.filtre === 'tout' ? '#projets' : '#' + a.dataset.filtre);
    }));
    const h = location.hash.slice(1);
    if ([...puces].some(a => a.dataset.filtre === h)) { appliquer(h); document.getElementById('projets').scrollIntoView(); }
  }

  // Diaporama d'images quand aucun showreel vidéo n'est défini
  const dia = document.querySelector('.diapo');
  if (dia) {
    const imgs = dia.dataset.diapo.split(' '); let n = 0;
    const go = () => { dia.style.backgroundImage = `url("${imgs[n++ % imgs.length]}")`; };
    go(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(go, 4500);
  }

  // Fiche avec plusieurs films : on change de lecteur
  const autres = document.querySelector('.autres');
  if (autres) {
    autres.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      const v = document.querySelector('.haut-fiche .video, .haut-fiche iframe');
      const t = document.createElement('template'); t.innerHTML = b.dataset.media;
      v.replaceWith(t.content.firstElementChild);
      autres.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    });
  }
}
