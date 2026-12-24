// Souligne dans le menu la section affichée à l'écran.
const links = new Map(
  [...document.querySelectorAll('nav a')].map((a) => [a.hash.slice(1), a])
);
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = links.get(target.id);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-45% 0px -54% 0px' }
);
for (const id of links.keys()) observer.observe(document.getElementById(id));
