/* ================= English / Vietnamese ================= */
/* ?lang= in the address, then the saved choice, then the browser language; everything but Vietnamese gets English. */
const LANG = (() => {
  let saved = null; try { saved = localStorage.getItem('k20x.lang'); } catch (e) {}
  const asked = new URLSearchParams(location.search).get('lang');
  return [asked, saved, (navigator.language || '').slice(0, 2).toLowerCase()].find(l => l === 'en' || l === 'vi') || 'en';
})();
const T = (vi, en) => LANG === 'vi' ? vi : en;
document.documentElement.lang = LANG;
if (LANG === 'vi') {
  document.title = 'Trạm Phóng K20';
  document.querySelectorAll('[data-vi]').forEach(e => { e.innerHTML = e.dataset.vi; });
  document.querySelectorAll('[data-vi-label]').forEach(e => e.setAttribute('aria-label', e.dataset.viLabel));
  document.querySelectorAll('[data-vi-title]').forEach(e => { e.title = e.dataset.viTitle; });
}
document.getElementById('classic').hidden = LANG !== 'vi'; /* the old 2D version exists in Vietnamese only */
{
  const b = document.getElementById('lang'), other = T('en', 'vi');
  b.textContent = other.toUpperCase(); b.lang = other; b.title = other === 'vi' ? 'Tiếng Việt' : 'English'; b.setAttribute('aria-label', b.title);
  b.onclick = () => { try { localStorage.setItem('k20x.lang', other); } catch (e) {} const u = new URL(location.href); u.searchParams.set('lang', other); location.replace(u.href); };
}
