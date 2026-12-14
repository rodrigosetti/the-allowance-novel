function preference(key) {
  try { return JSON.parse(localStorage.getItem('allowance-v1:' + key)); }
  catch { return null; }
}

const settings = preference('settings');
const sizes = {small: 17, medium: 19, large: 23};
document.body.classList.toggle('dark', settings?.theme === 'dark');
document.body.style.setProperty('--type', (sizes[settings?.size] || 19) + 'px');

// Repeat mentions supply their own paragraph instead of the primary passage.
if (/^#c\d+-p\d+$/.test(location.hash)) {
  for (const back of document.querySelectorAll('a[href^="../index.html"]')) back.hash = location.hash;
}

function setLanguage(language) {
  const key = language === 'pt-BR' ? 'pt' : 'en';
  document.documentElement.lang = language;
  for (const el of document.querySelectorAll('[data-pt]')) el.textContent = el.dataset[key];
  const image = document.querySelector('img');
  image.alt = image.getAttribute('data-' + key + '-alt');
  document.title = document.querySelector('h1').textContent + ' — ' + document.querySelector('.source span').textContent;
  for (const link of document.links) link.search = '?lang=' + language;
  for (const button of document.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.lang === language));
}

const requested = new URLSearchParams(location.search).get('lang') || preference('language');
setLanguage(requested === 'pt-BR' || requested === 'pt' ? 'pt-BR' : 'en');
for (const button of document.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    setLanguage(button.lang);
    if (location.protocol !== 'file:') history.replaceState(null, '', '?lang=' + button.lang + location.hash);
    try { localStorage.setItem('allowance-v1:language', JSON.stringify(button.lang)); } catch {}
  });
}
document.querySelector('.languages').hidden = false;
