document.addEventListener('DOMContentLoaded', () => {
  const packages = [
    { amount: '110', detail: '100 + 10 bono', price: '$18.00' },
    { amount: '341', detail: '310 + 31 bono', price: '$57.00' },
    { amount: '572', detail: '520 + 52 bono', price: '$89.00' },
    { amount: '1,166', detail: '1,060 + 106 bono', price: '$185.00', popular: true },
    { amount: '2,398', detail: '2,180 + 218 bono', price: '$340.00' },
    { amount: '6,160', detail: '5,600 + 560 bono', price: '$195.00' }
  ];
  const packageGrid = document.querySelector('#package-grid');
  packageGrid.innerHTML = packages.map((item, index) => `
    <button class="package-card ${item.popular ? 'popular' : ''}" type="button" data-package="${index}" aria-pressed="false">
      ${item.popular ? '<span class="package-badge">✦ POPULAR</span>' : ''}
      <span class="package-gem" aria-hidden="true">♦</span>
      <span><span class="package-amount">${item.amount}</span><span class="package-desc">${item.detail}</span></span>
      <span class="package-price">${item.price}</span>
    </button>`).join('');

  const dailyProducts = [
    { name: 'TARJETA SEMANAL LITE', total: '80', time: 'DIAMANTES EN 7 DÍAS', first: '+10', daily: '+10 CADA DÍA POR 7 DÍAS', price: '$15.00', days: 7, image: './assets/images/weekly-lite-product.jpg' },
    { name: 'TARJETA SEMANAL', total: '340', time: 'DIAMANTES EN 7 DÍAS', first: '+60', daily: '+40 CADA DÍA POR 7 DÍAS', price: '$35.00', days: 7, image: './assets/images/weekly-product.jpg' },
    { name: 'TARJETA MENSUAL', total: '1,800', time: 'DIAMANTES EN 30 DÍAS', first: '+300', daily: '+50 CADA DÍA POR 30 DÍAS', price: '$150.00', days: 14, image: './assets/images/monthly-product.jpg' }
  ];
  document.querySelector('#cards-stack').innerHTML = dailyProducts.map(product => `
    <article class="daily-card">
      <div class="daily-top"><div class="card-illustration"><img src="${product.image}" alt="" loading="lazy"></div><div><h3>${product.name}</h3><div class="daily-diamonds">${product.total}</div><p>${product.time}</p></div></div>
      <div class="bonus-line"><div class="bonus-box">${product.first}<small>AL COMPRAR</small></div><div class="daily-progress" aria-hidden="true">${'<i></i>'.repeat(product.days)}</div></div>
      <div class="daily-copy">${product.daily}</div>
      <div class="daily-bottom"><span class="daily-price">${product.price}</span><button class="buy-button" type="button" data-title="${product.name}">CONSULTAR <span>↗</span></button></div>
    </article>`).join('');

  let toastTimer;
  const toast = document.querySelector('#toast');
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3600);
  }

  packageGrid.addEventListener('click', event => {
    const card = event.target.closest('.package-card');
    if (!card) return;
    packageGrid.querySelectorAll('.package-card').forEach(button => {
      button.classList.toggle('is-selected', button === card);
      button.setAttribute('aria-pressed', String(button === card));
    });
    const item = packages[Number(card.dataset.package)];
    showToast(`Seleccionaste ${item.amount} diamantes (${item.price}). Confirma precio y disponibilidad antes de pagar.`);
  });

  document.querySelectorAll('.buy-button').forEach(button => button.addEventListener('click', () => {
    showToast(`${button.dataset.title}: consulta disponibilidad. La página todavía no procesa pagos.`);
  }));

  const menuButton = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.09 });
    document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
  } else {
    document.querySelectorAll('.reveal').forEach(section => section.classList.add('in-view'));
  }

  // Pequeños destellos al mover el cursor por los botones; sin lluvia constante.
  document.querySelectorAll('.button-red, .buy-button, .header-cta').forEach(button => {
    let lastSpark = 0;
    button.addEventListener('pointermove', event => {
      const now = performance.now();
      if (now - lastSpark < 75) return;
      lastSpark = now;
      const bounds = button.getBoundingClientRect();
      const spark = document.createElement('span');
      spark.className = 'cursor-spark';
      spark.textContent = Math.random() > .5 ? '✦' : '·';
      spark.style.left = `${event.clientX - bounds.left}px`;
      spark.style.top = `${event.clientY - bounds.top}px`;
      button.appendChild(spark);
      setTimeout(() => spark.remove(), 650);
    });
  });
});
