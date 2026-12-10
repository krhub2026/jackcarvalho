(() => {
  'use strict';
  const config = window.JACK_CONFIG;
  if (!config) return;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  };
  function externalLink(text, href, className) {
    const link = element('a', className, text);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function whatsappUrl(message = config.whatsapp.message) {
    if (config.whatsapp.number) {
      return `https://wa.me/${config.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    }
    return config.whatsapp.url || config.instagram.url;
  }
  function picture(src, alt, className) {
    const image = element('img', className);
    image.src = src;
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = 900;
    image.height = 900;
    return image;
  }

  // Liame de contato único para cabeçalho, rodapé e chamadas de atendimento.
  $$('[data-instagram]').forEach(link => { link.href = config.instagram.url; });
  $$('[data-instagram-handle]').forEach(node => { node.textContent = config.instagram.handle; });
  const instagramScreenshot = $('#instagram-screenshot');
  if (instagramScreenshot && config.instagram.screenshot) {
    instagramScreenshot.src = config.instagram.screenshot;
    instagramScreenshot.alt = config.instagram.screenshotAlt;
  }
  $$('[data-whatsapp]').forEach(link => { link.href = whatsappUrl(link.dataset.message || config.whatsapp.message); });
  $('#mission-text').textContent = config.mission;
  $('#footer-name').textContent = config.name;
  $('#year').textContent = new Date().getFullYear();

  if (config.logo) {
    $$('.brand').forEach(brand => {
      const image = picture(config.logo, config.name, 'brand-logo');
      image.loading = 'eager';
      brand.replaceChildren(image);
    });
  }
  function configureImage(id, data) {
    if (!data || !data.src) return;
    const image = $(id);
    image.src = data.src;
    image.alt = data.alt;
  }
  configureImage('#hero-image', config.hero);
  configureImage('#about-image', config.about);

  // Navegação mobile: teclado, clique fora e retorno ao layout desktop.
  const menu = $('#navigation');
  const toggle = $('#menu-toggle');
  function updateMenuHeight() {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const headerBottom = $('.header').getBoundingClientRect().bottom;
    // Usa o espaço realmente disponível, incluindo os avisos acima do cabeçalho.
    menu.style.maxHeight = `${Math.max(0, viewportHeight - headerBottom - 8)}px`;
  }
  function closeMenu(returnFocus = false) {
    menu.classList.remove('is-open');
    menu.style.removeProperty('max-height');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open);
    if (open) updateMenuHeight();
    else menu.style.removeProperty('max-height');
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  const desktop = window.matchMedia('(min-width: 981px)');
  desktop.addEventListener('change', event => { if (event.matches) closeMenu(); });
  window.addEventListener('resize', updateMenuHeight, { passive: true });
  window.addEventListener('scroll', updateMenuHeight, { passive: true });
  window.visualViewport?.addEventListener('resize', updateMenuHeight, { passive: true });

  // Catálogo da empresa, com consultas específicas pelo WhatsApp.
  const products = config.products || [];
  function productCard(product) {
    const card = element('article', 'product-card');
    const visual = element('div', 'product-photo');
    const image = picture(product.image, product.alt || product.name);
    image.width = product.width || 900;
    image.height = product.height || 900;
    visual.append(image);
    const copy = element('div', 'product-copy');
    copy.append(element('p', 'product-category', product.category), element('h3', '', product.name), element('p', 'product-description', product.description));
    const message = `Olá! Vim pelo site da Jack Carvalho. Gostaria de consultar a disponibilidade do produto ${product.name}.`;
    const link = externalLink('Consultar disponibilidade', whatsappUrl(message), 'product-link');
    link.setAttribute('aria-label', `Consultar disponibilidade: ${product.name} (WhatsApp)`);
    copy.append(link);
    card.append(visual, copy);
    return card;
  }
  function renderProducts(category = 'Todos') {
    const grid = $('#products-grid');
    const selected = products.filter(product => category === 'Todos' || product.category === category);
    grid.classList.toggle('many-products', selected.length >= 3);
    grid.replaceChildren(...selected.map(productCard));
    $('#product-count').textContent = `${selected.length} ${selected.length === 1 ? 'produto apresentado' : 'produtos apresentados'}.`;
    if (!products.length) {
      const empty = element('div', 'empty-catalog');
      empty.append(element('h3', '', 'Vamos encontrar o seu próximo cuidado?'), element('p', '', 'Fale com a equipe para conhecer os produtos disponíveis.'), externalLink('Consultar produtos pelo WhatsApp', whatsappUrl(), 'button button-dark'));
      grid.append(empty);
    }
    window.dispatchEvent(new Event('jack:products-rendered'));
  }
  renderProducts();
  const categories = ['Todos', ...new Set(products.map(product => product.category).filter(Boolean))];
  if (categories.length > 2) {
    const filters = $('#product-filters');
    filters.hidden = false;
    categories.forEach(category => {
      const button = element('button', 'filter-button', category);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(category === 'Todos'));
      button.addEventListener('click', () => {
        filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderProducts(category);
      });
      filters.append(button);
    });
  }

  // Só apresenta o salão quando a atividade está confirmada na configuração.
  $('#salao').hidden = !config.salon.enabled;
  $$('[data-salon-link]').forEach(link => { link.hidden = !config.salon.enabled; });
  if (config.salon.enabled) {
    configureImage('#salon-image', config.salon);
    if (config.services.length) {
      const grid = $('#services-grid');
      grid.hidden = false;
      config.services.forEach(service => {
        const card = element('article', 'service-card');
        if (service.image) card.append(picture(service.image, service.alt || service.name));
        card.append(element('h3', '', service.name), element('p', '', service.description));
        grid.append(card);
      });
    }
  }

  // Galeria sem integração automática: só usa fotos inseridas na configuração.
  const dialog = $('#gallery-dialog');
  let lastGalleryButton;
  if (config.gallery.length) {
    $('#gallery-grid').hidden = false;
    config.gallery.forEach(photo => {
      const button = element('button', 'gallery-item');
      button.type = 'button';
      button.setAttribute('aria-label', `Ampliar foto: ${photo.alt}`);
      button.append(picture(photo.src, photo.alt));
      if (photo.caption) button.append(element('span', '', photo.caption));
      button.addEventListener('click', () => {
        lastGalleryButton = button;
        $('#gallery-large-image').src = photo.src;
        $('#gallery-large-image').alt = photo.alt;
        $('#gallery-caption').textContent = photo.caption || photo.alt;
        dialog.showModal();
        document.body.classList.add('dialog-open');
      });
      $('#gallery-grid').append(button);
    });
  }
  $('#gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    lastGalleryButton?.focus();
  });

  // Endereço e horário fornecidos pelo responsável, sem geolocalização inventada.
  const address = config.address;
  const location = `${address.district} · ${address.city}, ${address.state}`;
  $('.topline .container > span').textContent = location;
  $('.hero-location > span').textContent = `Esperamos você em ${address.district}, ${address.state}`;
  $('.footer-bottom > span').textContent = `${address.district}, ${address.city} · ${address.state}`;
  $('.map-placeholder > p:not(.map-note)').textContent = location;
  $('.salon-hours > span').textContent = config.hours[0].days.toUpperCase();
  $('.salon-hours > strong').textContent = config.hours[0].time;
  const addressNode = $('#address');
  [address.street, `${address.district} · ${address.city} / ${address.state}`, `CEP ${address.postalCode} · ${address.country}`].forEach((line, index) => {
    if (index) addressNode.append(document.createElement('br'));
    addressNode.append(document.createTextNode(line));
  });
  config.hours.forEach(row => {
    const group = element('div');
    group.append(element('dt', '', row.days), element('dd', '', row.time));
    $('#hours').append(group);
  });
  const mapsQuery = encodeURIComponent(`${address.street}, ${address.district}, ${address.city}, ${address.state}, ${address.country}`);
  $('#maps-link').href = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  $('#load-map').addEventListener('click', () => {
    $('#map').src = `https://maps.google.com/maps?q=${mapsQuery}&output=embed`;
    $('#map').hidden = false;
    $('#map-placeholder').hidden = true;
    $('#map').focus();
  });
  if (config.phone) {
    $('#phone-row').hidden = false;
    $('#phone-link').href = `tel:${config.phone.number.replace(/[^\d+]/g, '')}`;
    $('#phone-link').textContent = config.phone.display;
  }

  // SEO local com informações confirmadas; sem notas, avaliações ou preços.
  const metadata = element('script');
  metadata.type = 'application/ld+json';
  metadata.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': config.salon.enabled ? 'BeautySalon' : 'Store',
    name: config.fullName, description: config.mission,
    address: { '@type': 'PostalAddress', streetAddress: `${address.street}, ${address.district}`, addressLocality: address.city, addressRegion: address.state, postalCode: address.postalCode, addressCountry: 'BR' },
    sameAs: [config.instagram.url, config.whatsapp.url],
    openingHoursSpecification: config.hours.filter(row => row.schemaDays).map(row => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: row.schemaDays, opens: row.opens, closes: row.closes }))
  });
  document.head.append(metadata);

  if ('IntersectionObserver' in window) {
    const navLinks = $$('.navigation a[href^="#"]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id === 'conteudo' ? 'inicio' : entry.target.id;
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${sectionId}`) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-18% 0px -55% 0px', threshold: 0 });
    $$('#sobre, #produtos, #salao, #contato').filter(section => !section.hidden).forEach(section => observer.observe(section));
    // O banner não tem ID próprio para preservar a âncora do cabeçalho.
    $('.hero').id = 'banner';
    const heroObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === '#inicio') link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }, { threshold: .3 });
    heroObserver.observe($('.hero'));
  }
})();
