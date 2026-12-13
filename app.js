const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
let currentPage = 'home';
let pageAnimation;
const pageMotion = matchMedia('(prefers-reduced-motion: reduce)');
pageMotion.addEventListener('change', () => {
  if (pageMotion.matches) pageAnimation?.cancel();
});
function renderPage(moveToPage = true) {
  const route = location.hash.slice(1).split('?')[0] || 'home';
  const page = route === 'inquiry' ? 'financing' : route === 'main' ? currentPage : ['home','inventory','financing','contact'].includes(route) ? route : 'home';
  const previousPage = currentPage;
  currentPage = page;
  pageAnimation?.cancel();
  document.querySelectorAll('main > section[id]').forEach(section => {
    section.hidden = section.id !== page;
  });
  document.querySelector('.location-strip').hidden = page !== 'home';
  navigation.querySelectorAll('a').forEach(link => {
    const active = link.hash === '#' + page;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const names = {home:'Home',inventory:'Inventory',financing:'Financing',contact:'Contact'};
  document.title = names[page] + ' | Done Deal by Jett Lau';
  closeMenu();
  if (moveToPage) {
    if (route === 'inquiry') document.querySelector('#financing')?.scrollIntoView({behavior:'instant',block:'start'});
    else window.scrollTo({top:0,behavior:'instant'});
    const heading = document.querySelector('#' + (route === 'inquiry' ? 'financing' : page) + ' h1, #' + (route === 'inquiry' ? 'financing' : page) + ' h2');
    if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
  }
  if (moveToPage && page !== previousPage && !pageMotion.matches) {
    const order = ['home','inventory','financing','contact'];
    const direction = order.indexOf(page) > order.indexOf(previousPage) ? 1 : -1;
    pageAnimation = document.querySelector('main').animate([
      {opacity:0,transform:`translateX(${direction * 36}px)`},
      {opacity:1,transform:'translateX(0)'}
    ], {duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
  }
}
window.addEventListener('hashchange', () => renderPage());
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  if (link.hash === location.hash) { event.preventDefault(); renderPage(); }
});
renderPage(false);
document.querySelector('#year').textContent = new Date().getFullYear();

// A short brand reveal on a fresh home visit. Anchor links stay immediate.
function playGarageIntro() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (location.hash && location.hash !== '#home')) return;
  const intro = document.createElement('dialog');
  intro.className = 'garage-intro dd-intro';
  intro.setAttribute('aria-label', 'Welcome to Done Deal by Jett Lau');
  intro.innerHTML = `<div class="dd-intro-grid" aria-hidden="true"></div><div class="dd-intro-lane" aria-hidden="true"><i></i><i></i><i></i></div><div class="dd-intro-content"><span class="dd-intro-kicker"><i></i> BIG BIKES <b>/</b> PHILIPPINES <i></i></span><div class="dd-intro-logo"><img src="assets/done-deal-logo-cropped.png" alt="Done Deal by Jett Lau"></div><p class="dd-intro-title">YOUR NEXT RIDE.<br><span>YOUR NEXT DEAL.</span></p><div class="dd-intro-bottom"><span>DONE DEAL <b>×</b> JETT LAU</span><span>READY WHEN YOU ARE <i>↗</i></span></div><div class="dd-intro-progress"><i></i></div></div><span class="dd-intro-index" aria-hidden="true">DD<span>01</span></span><button class="dd-intro-skip" type="button" autofocus>SKIP INTRO <span>↗</span></button>`;
  document.body.append(intro);
  const previousFocus = document.activeElement;
  document.body.classList.add('garage-intro-active');
  let timer, finished = false;
  const finish = (userSkipped = false) => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    intro.close();
    intro.remove();
    document.body.classList.remove('garage-intro-active');
    document.querySelector('.hero').classList.add('garage-hero-arrive');
    if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) previousFocus.focus({preventScroll:true});
    else if (userSkipped) document.querySelector('.hero .button').focus({preventScroll:true});
  };
  intro.querySelector('button').addEventListener('click', () => finish(true));
  intro.addEventListener('cancel', event => { event.preventDefault(); finish(true); });
  intro.addEventListener('animationend', event => {
    if (event.target === intro && event.animationName === 'dd-intro-exit') finish();
  });
  try { intro.showModal(); timer = setTimeout(finish, 2850); }
  catch { finish(); }
}
playGarageIntro();
