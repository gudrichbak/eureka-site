// Carrousel avec des points : chaque point montre une carte, et le point actif suit le glissement au doigt.
// Balises attendues : [data-points] autour de [data-piste] (les cartes) et des boutons [data-point].
document.querySelectorAll<HTMLElement>('[data-points]').forEach((bloc) => {
  const piste = bloc.querySelector<HTMLElement>('[data-piste]');
  const points = [...bloc.querySelectorAll<HTMLButtonElement>('[data-point]')];
  if (!piste || points.length === 0) return;
  const cartes = [...piste.children] as HTMLElement[];

  const activer = (n: number) => {
    points.forEach((p, i) => (i === n ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
  };

  points.forEach((point, i) => {
    point.addEventListener('click', () => {
      const carte = cartes[i];
      if (!carte) return;
      piste.scrollTo({ left: carte.offsetLeft - cartes[0].offsetLeft, behavior: 'smooth' });
      activer(i);
    });
  });

  // Glissement : le point de la carte la plus proche du bord gauche devient actif
  piste.addEventListener(
    'scroll',
    () => {
      const fin = piste.scrollWidth - piste.clientWidth;
      if (fin <= 0) return;
      if (piste.scrollLeft >= fin - 2) return activer(cartes.length - 1);
      let proche = 0;
      cartes.forEach((c, i) => {
        const ecart = Math.abs(c.offsetLeft - cartes[0].offsetLeft - piste.scrollLeft);
        const meilleur = Math.abs(cartes[proche].offsetLeft - cartes[0].offsetLeft - piste.scrollLeft);
        if (ecart < meilleur) proche = i;
      });
      activer(proche);
    },
    { passive: true },
  );
});
