/**
 * Site images live on Cloudinary and are served from its CDN.
 *
 * `q_100` keeps the delivered pixels identical to the file that was uploaded
 * (verified image by image); without it Cloudinary applies its default
 * "automatic good quality" re-encode.
 */
export const CDN = 'https://res.cloudinary.com/yduv1kbg/image/upload/q_100/portfolio';

/**
 * Files that are not really images: these three came into the repo as saved
 * HTML pages, so Cloudinary rejects them. They stay on the local path until
 * real screenshots replace them.
 */
const LOCAL_ONLY = new Set([
  // Added 29 December 2026: captured from the live site, served from the repo so the
  // PNG reaches the card and the project page byte for byte as it was captured.
  '/assets/shots/masmouh-landing.png',
  '/assets/shots/masmouh-check.png',
  '/assets/shots/saytar-home.jpg',
  '/assets/shots/saytar-speed.jpg',
  '/assets/shots/saytar-wifi.jpg',
  '/assets/og-articles.png',
  '/assets/shots/social-login-card.png',
  '/assets/shots/egypt-payments-ports-card.png',
  // Added 30 December 2026: the three Lawha screens, captured from the live site.
  '/assets/shots/lawha-dash.jpg',
  '/assets/shots/lawha-products-dark.jpg',
  '/assets/shots/lawha-login.jpg',
]);

/** Map a public path to its Cloudinary URL, or return it unchanged. */
export function img(path: string): string {
  if (LOCAL_ONLY.has(path)) return path;
  // me.png is a JPEG on disk, so Cloudinary stored it with a .jpg id.
  if (path === '/me.png') return `${CDN}/me.jpg`;
  if (path.startsWith('/assets/') && /\.(jpe?g|png)$/i.test(path)) return `${CDN}${path}`;
  return path;
}
