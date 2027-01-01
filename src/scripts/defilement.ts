// Carrousels simples (offres, avis, galerie du Studio) : les flèches font défiler la piste d'une carte.
// Sur téléphone, on peut aussi glisser au doigt.
// Balises attendues : [data-defilement] autour de [data-piste], [data-precedent] et [data-suivant].
document.querySelectorAll<HTMLElement>('[data-defilement]').forEach((bloc) => {
  const piste = bloc.querySelector<HTMLElement>('[data-piste]');
  if (!piste) return;
  const precedents = bloc.querySelectorAll<HTMLButtonElement>('[data-precedent]');
  const suivants = bloc.querySelectorAll<HTMLButtonElement>('[data-suivant]');

  const pas = () => {
    const carte = piste.firstElementChild as HTMLElement | null;
    return (carte?.offsetWidth ?? 300) + (parseFloat(getComputedStyle(piste).columnGap) || 16);
  };
  const majEtat = () => {
    const fin = piste.scrollWidth - piste.clientWidth;
    precedents.forEach((b) => (b.disabled = piste.scrollLeft <= 2));
    suivants.forEach((b) => (b.disabled = piste.scrollLeft >= fin - 2));
  };
  precedents.forEach((b) => b.addEventListener('click', () => piste.scrollBy({ left: -pas(), behavior: 'smooth' })));
  suivants.forEach((b) => b.addEventListener('click', () => piste.scrollBy({ left: pas(), behavior: 'smooth' })));
  piste.addEventListener('scroll', majEtat, { passive: true });
  window.addEventListener('resize', majEtat);
  majEtat();
});
