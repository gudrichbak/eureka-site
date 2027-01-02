// Bande « Ils nous ont fait confiance » : les flèches avancent ou reculent d'un logo.
// Le défilement continu est fait en CSS ; ici on décale simplement son moment de lecture.
// Si l'animation est coupée (réglage « réduire les animations »), les flèches font glisser la bande.

import { chargerImages, glisserBande } from './bande';

export function lancerConfiance() {
  document.querySelectorAll<HTMLElement>('[data-confiance]').forEach((bloc) => {
    const piste = bloc.querySelector<HTMLElement>('[data-piste]');
    if (!piste) return;
    const fenetre = bloc.querySelector<HTMLElement>('.fenetre');
    if (fenetre) {
      chargerImages(fenetre);
      glisserBande(fenetre, piste);
    }
    let decalage = 0;

    // Largeur d'un logo et de l'espace qui le suit
    const pas = () => {
      const premier = piste.firstElementChild as HTMLElement | null;
      if (!premier) return 0;
      return premier.offsetWidth + parseFloat(getComputedStyle(piste).columnGap || '0');
    };

    const bouger = (sens: 1 | -1) => {
      const moitie = piste.scrollWidth / 2;
      if (!moitie) return;
      const [animation] = piste.getAnimations();
      const duree = Number(animation?.effect?.getTiming().duration);
      if (animation && duree > 0) {
        const temps = Number(animation.currentTime ?? 0) + (sens * duree * pas()) / moitie;
        animation.currentTime = ((temps % duree) + duree) % duree;
        return;
      }
      // Sans animation : on fait glisser la bande d'un logo
      decalage = (((decalage + sens * pas()) % moitie) + moitie) % moitie;
      piste.style.transition = 'transform 0.3s ease';
      piste.style.transform = `translateX(${-decalage}px)`;
    };

    bloc.querySelectorAll('[data-suivant]').forEach((b) => b.addEventListener('click', () => bouger(1)));
    bloc.querySelectorAll('[data-precedent]').forEach((b) => b.addEventListener('click', () => bouger(-1)));
  });
}
