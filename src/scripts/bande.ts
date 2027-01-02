// Outils communs aux bandes qui défilent seules (galeries de réalisations, « Ils nous ont fait confiance »).
//
// 1. Chargement des images : elles sont en chargement différé, mais Chrome ne les charge pas quand
//    c'est l'animation (et non le défilement de la page) qui les amène à l'écran : cadres noirs.
//    Dès que la bande approche de l'écran, on demande donc toutes ses images.
// 2. Glissement au doigt (ou à la souris) : la bande suit le doigt, garde un peu d'élan au lâcher,
//    puis reprend son défilement automatique après une courte pause.
//    On ne touche qu'au moment de lecture de l'animation CSS : la boucle sans fin reste la même.

const PAUSE_APRES = 2500; // ms avant que la bande reparte seule
const SEUIL = 8; // px : en dessous, c'est un simple toucher (ouvre la visionneuse)

export function chargerImages(fenetre: HTMLElement) {
  const images = [...fenetre.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')];
  if (!images.length) return;
  const tout = () => images.forEach((img) => (img.loading = 'eager'));
  if (!('IntersectionObserver' in window)) return tout();
  const guet = new IntersectionObserver(
    (entrees) => {
      if (entrees.some((e) => e.isIntersecting)) {
        tout();
        guet.disconnect();
      }
    },
    { rootMargin: '800px 0px' },
  );
  guet.observe(fenetre);
}

export function glisserBande(fenetre: HTMLElement, piste: HTMLElement) {
  const animation = () => piste.getAnimations()[0];
  // Bande arrêtée (réglage « réduire les animations ») : la fenêtre défile déjà au doigt
  if (!animation()) return;

  let depart: { x: number; y: number; temps: number } | null = null;
  let glisse = false;
  let dernierX = 0;
  let dernierMoment = 0;
  let vitesse = 0; // px par ms
  let elan = 0;
  let reprise = 0;

  // Décale la bande de dx pixels (dx > 0 : la bande va vers la droite)
  const decaler = (dx: number) => {
    const a = animation();
    const duree = Number(a?.effect?.getTiming().duration);
    const moitie = piste.scrollWidth / 2;
    if (!a || !(duree > 0) || !moitie) return;
    const temps = Number(a.currentTime ?? 0) - (dx * duree) / moitie;
    a.currentTime = ((temps % duree) + duree) % duree;
  };
  const tenir = () => {
    window.clearTimeout(reprise);
    cancelAnimationFrame(elan);
    piste.classList.add('tenue');
  };
  const relacher = () => {
    window.clearTimeout(reprise);
    reprise = window.setTimeout(() => piste.classList.remove('tenue'), PAUSE_APRES);
  };

  fenetre.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    depart = { x: e.clientX, y: e.clientY, temps: Number(animation()?.currentTime ?? 0) };
    glisse = false;
    dernierX = e.clientX;
    dernierMoment = e.timeStamp;
    vitesse = 0;
  });
  fenetre.addEventListener('pointermove', (e) => {
    if (!depart) return;
    const dx = e.clientX - depart.x;
    if (!glisse) {
      // Geste surtout vertical : on laisse la page défiler
      if (Math.abs(e.clientY - depart.y) > Math.abs(dx) && Math.abs(e.clientY - depart.y) > SEUIL) {
        depart = null;
        return;
      }
      if (Math.abs(dx) < SEUIL) return;
      glisse = true;
      tenir();
      fenetre.setPointerCapture(e.pointerId);
    }
    const pas = e.clientX - dernierX;
    const duree = e.timeStamp - dernierMoment;
    if (duree > 0) vitesse = 0.8 * (pas / duree) + 0.2 * vitesse;
    dernierX = e.clientX;
    dernierMoment = e.timeStamp;
    decaler(pas);
  });
  const fin = (e: PointerEvent) => {
    if (!depart) return;
    depart = null;
    if (!glisse) return;
    if (fenetre.hasPointerCapture(e.pointerId)) fenetre.releasePointerCapture(e.pointerId);
    // Un peu d'élan, qui s'éteint en une demi-seconde environ
    let v = Math.max(-3, Math.min(3, vitesse));
    let avant = performance.now();
    const avancer = (maintenant: number) => {
      const ecoule = maintenant - avant;
      avant = maintenant;
      decaler(v * ecoule);
      v *= Math.pow(0.994, ecoule);
      if (Math.abs(v) > 0.02) elan = requestAnimationFrame(avancer);
    };
    elan = requestAnimationFrame(avancer);
    relacher();
  };
  fenetre.addEventListener('pointerup', fin);
  fenetre.addEventListener('pointercancel', fin);
  // Après un glissement, le clic qui suit n'ouvre pas la visionneuse
  fenetre.addEventListener(
    'click',
    (e) => {
      if (glisse) {
        e.preventDefault();
        e.stopPropagation();
        glisse = false;
      }
    },
    true,
  );
  // Les images ne se « déplacent » pas comme des fichiers quand on les tire à la souris
  fenetre.addEventListener('dragstart', (e) => e.preventDefault());
}
