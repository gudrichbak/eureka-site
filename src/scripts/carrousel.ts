// Carrousels de réalisations (accueil et pages des pôles), maquettes du 31/12.
// - La bande défile seule en CSS ; sa durée dépend de sa longueur, pour garder la vitesse de la maquette.
// - On peut aussi la faire glisser au doigt ; ses images sont chargées avant d'arriver (voir bande.ts).
// - Les flèches avancent ou reculent d'une carte (on décale le moment de lecture de l'animation).
// - Un clic sur une carte ouvre la visionneuse : flèches, touches ← →, glissement du doigt
//   (gauche/droite ou haut/bas), Échap pour fermer.

import { chargerImages, glisserBande } from './bande';

export function lancerCarrousels() {
  document.querySelectorAll<HTMLElement>('[data-carrousel]').forEach((bloc) => {
    const fenetre = bloc.querySelector<HTMLElement>('[data-fenetre]');
    const piste = bloc.querySelector<HTMLElement>('[data-piste]');
    const dialogue = bloc.querySelector<HTMLDialogElement>('[data-visionneuse]');
    if (!fenetre || !piste || !dialogue) return;
    const cartes = [...piste.querySelectorAll<HTMLButtonElement>('.carte:not([data-copie])')];
    const ordi = window.matchMedia('(min-width: 1024px)');
    chargerImages(fenetre);
    glisserBande(fenetre, piste);

    // Durée d'un tour = longueur d'une copie de la bande / vitesse de la maquette
    const regler = () => {
      const style = getComputedStyle(bloc);
      const vitesse = Number(style.getPropertyValue(ordi.matches ? '--vitesse-ordi' : '--vitesse-mobile')) || 60;
      piste.style.setProperty('--duree', `${piste.scrollWidth / 2 / vitesse}s`);
    };
    regler();
    ordi.addEventListener('change', regler);
    window.addEventListener('load', regler);

    const pas = () => (cartes[0]?.offsetWidth ?? 300) + (parseFloat(getComputedStyle(piste).columnGap) || 16);
    const bouger = (sens: 1 | -1) => {
      const [animation] = piste.getAnimations();
      const duree = Number(animation?.effect?.getTiming().duration);
      const moitie = piste.scrollWidth / 2;
      if (animation && duree > 0 && moitie) {
        const temps = Number(animation.currentTime ?? 0) + (sens * duree * pas()) / moitie;
        animation.currentTime = ((temps % duree) + duree) % duree;
        return;
      }
      // Sans animation : la fenêtre glisse d'une carte
      fenetre.scrollBy({ left: sens * pas(), behavior: 'smooth' });
    };
    bloc.querySelector('[data-suivant]')?.addEventListener('click', () => bouger(1));
    bloc.querySelector('[data-precedent]')?.addEventListener('click', () => bouger(-1));

    // ---------- Visionneuse ----------
    const media = dialogue.querySelector<HTMLElement>('[data-media]');
    const compte = dialogue.querySelector<HTMLElement>('[data-compte]');
    if (!media || !compte) return;
    let courant = 0;

    const montrer = (i: number) => {
      courant = (i + cartes.length) % cartes.length;
      const carte = cartes[courant];
      const { grande = '', video, titre = '' } = carte.dataset;
      media.replaceChildren();
      if (video) {
        const v = document.createElement('video');
        v.src = video;
        if (grande) v.poster = grande;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        v.setAttribute('aria-label', titre);
        media.append(v);
      } else {
        const img = document.createElement('img');
        img.src = grande;
        img.alt = titre;
        media.append(img);
      }
      compte.textContent = `${courant + 1} / ${cartes.length}`;
    };

    piste.querySelectorAll<HTMLButtonElement>('.carte').forEach((carte) =>
      carte.addEventListener('click', () => {
        montrer(Number(carte.dataset.index));
        dialogue.showModal();
      }),
    );
    dialogue.querySelector('[data-fermer]')?.addEventListener('click', () => dialogue.close());
    dialogue.querySelector('[data-v-precedent]')?.addEventListener('click', () => montrer(courant - 1));
    dialogue.querySelector('[data-v-suivant]')?.addEventListener('click', () => montrer(courant + 1));
    // La vidéo s'arrête à la fermeture
    dialogue.addEventListener('close', () => media.replaceChildren());
    // Un clic sur le fond (hors image et boutons) ferme aussi
    dialogue.addEventListener('click', (e) => {
      if (e.target === dialogue) dialogue.close();
    });
    dialogue.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') montrer(courant + 1);
      if (e.key === 'ArrowLeft') montrer(courant - 1);
    });
    // Glissement du doigt : vers la gauche ou vers le haut = image suivante,
    // vers la droite ou vers le bas = image précédente (comme un fil Instagram).
    let depart: { x: number; y: number } | null = null;
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)');
    const glisser = (sens: 1 | -1, vertical: boolean) => {
      montrer(courant + sens);
      if (reduire.matches) return;
      // La nouvelle image arrive du côté où le doigt l'a poussée
      const decalage = `${sens * 48}px`;
      media.animate(
        [{ transform: vertical ? `translateY(${decalage})` : `translateX(${decalage})`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 260, easing: 'ease-out' },
      );
    };
    dialogue.addEventListener(
      'touchstart',
      (e) => {
        const t = e.touches[0];
        depart = e.touches.length === 1 && t ? { x: t.clientX, y: t.clientY } : null;
      },
      { passive: true },
    );
    dialogue.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0];
      if (!depart || !t) return;
      const dx = t.clientX - depart.x;
      const dy = t.clientY - depart.y;
      depart = null;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 50) glisser(dy < 0 ? 1 : -1, true);
      else if (Math.abs(dx) > 40) glisser(dx < 0 ? 1 : -1, false);
    });
  });
}
