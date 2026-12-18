/* Scroll to top. On laptop sizes the page scrolls inside .app, so reset both. */
export function scrollTop(smooth = false) {
  if (smooth) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const app = document.querySelector('.app');
    if (app) app.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.scrollTo(0, 0);
  const app = document.querySelector('.app');
  if (app) app.scrollTop = 0;
}
