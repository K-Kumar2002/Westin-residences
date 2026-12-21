const filters = document.querySelectorAll('[data-plan-filter]');
const plans = document.querySelectorAll('[data-plan]');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    const selection = filter.dataset.planFilter;
    plans.forEach(plan => {
      plan.hidden = selection !== 'all' && selection !== plan.dataset.plan;
    });
  });
}

const estimator = document.querySelector('#estimate-plan');
const estimateTotal = document.querySelector('#estimate-total');
const estimateArea = document.querySelector('#estimate-area');
const estimateRate = document.querySelector('#estimate-rate');
const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});
const areaNum = new Intl.NumberFormat('en-IN');

function updateEstimate() {
  const { area, rate } = estimator.selectedOptions[0].dataset;
  estimateTotal.value = rupees.format(Number(area) * Number(rate));
  if (estimateArea) estimateArea.textContent = `${areaNum.format(Number(area))} sq ft`;
  if (estimateRate) estimateRate.textContent = `${rupees.format(Number(rate))} / sq ft`;
}

estimator.addEventListener('change', updateEstimate);
updateEstimate();

const amenities = document.querySelectorAll('.directory details');
const amenityImage = document.querySelector('.amenity-photo img');
const amenityCaption = document.querySelector('.amenity-photo figcaption');

for (const category of amenities) {
  category.addEventListener('toggle', () => {
    if (!category.open) return;
    for (const other of amenities) {
      if (category !== other) other.open = false;
    }
    const photoFile = category.dataset.photo.includes('.') ? category.dataset.photo : `${category.dataset.photo}.jpg`;
    amenityImage.src = `assets/images/amenities/${photoFile}`;
    amenityImage.alt = category.dataset.label;
    amenityCaption.textContent = category.dataset.label;
  });
}

const tourStart = document.getElementById('load-tour');
const tourLink = document.getElementById('tour-link');
const isMobileOrTablet = window.matchMedia('(max-width: 1040px), (pointer: coarse)');

if (tourStart && tourLink) {
  tourStart.addEventListener('click', () => {
    if (isMobileOrTablet.matches) {
      window.location.assign(tourLink.href);
      return;
    }
    const frame = document.createElement('iframe');
    frame.src = tourLink.href;
    frame.title = 'The Westin Residences Gurugram 360° balcony views';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.style.width = '100%';
    frame.style.height = '100%';
    frame.style.border = '0';
    tourStart.replaceWith(frame);
    frame.focus({ preventScroll: true });
  });
}

let countersAnimated = false;

function resetCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  for (const counter of counters) {
    const decimals = (counter.dataset.counter.split('.')[1] || '').length;
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';
    counter.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`;
  }
}

function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;
  const counters = document.querySelectorAll('[data-counter]');
  for (const counter of counters) {
    const target = Number(counter.dataset.counter);
    const decimals = (counter.dataset.counter.split('.')[1] || '').length;
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';
    const duration = 2200;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const value = progress < 1 ? (target * eased).toFixed(decimals) : counter.dataset.counter;
      counter.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(update);
    }

    window.requestAnimationFrame(update);
  }
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroSlides = document.querySelectorAll('.hero-slide');

if (heroSlides.length > 1 && !reduceMotion) {
  let activeHeroSlide = 0;
  window.setInterval(() => {
    heroSlides[activeHeroSlide].classList.remove('is-active');
    activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
    heroSlides[activeHeroSlide].classList.add('is-active');
  }, 5000);
}

if ('IntersectionObserver' in window && !reduceMotion) {
  resetCounters();

  const metricsRow = document.querySelector('.metrics-inner');
  if (metricsRow) {
    const counterObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animateCounters();
        counterObserver.unobserve(entry.target);
      }
    }, { threshold: 0.35 });
    counterObserver.observe(metricsRow);
  }

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('main > section:not(.hero)').forEach(section => {
    section.classList.add('reveal-pending');
    revealObserver.observe(section);
  });
}

const updatesTrack = document.getElementById('updates-track');
const updatesPrev = document.getElementById('updates-prev');
const updatesNext = document.getElementById('updates-next');

if (updatesTrack && updatesPrev && updatesNext) {
  const getStep = () => {
    const slide = updatesTrack.querySelector('.update-slide');
    const gap = parseFloat(window.getComputedStyle(updatesTrack).gap) || 20;
    return slide ? slide.getBoundingClientRect().width + gap : 340;
  };

  const scrollUpdates = direction => {
    const maxScroll = updatesTrack.scrollWidth - updatesTrack.clientWidth;
    if (direction > 0 && updatesTrack.scrollLeft >= maxScroll - 4) {
      updatesTrack.scrollTo({ left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    if (direction < 0 && updatesTrack.scrollLeft <= 4) {
      updatesTrack.scrollTo({ left: maxScroll, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    updatesTrack.scrollBy({ left: direction * getStep(), behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  updatesPrev.addEventListener('click', () => scrollUpdates(-1));
  updatesNext.addEventListener('click', () => scrollUpdates(1));

  if (!reduceMotion) {
    let updatesPaused = false;
    const pause = () => { updatesPaused = true; };
    const resume = () => { updatesPaused = false; };

    updatesTrack.addEventListener('mouseenter', pause);
    updatesTrack.addEventListener('mouseleave', resume);
    updatesTrack.addEventListener('focusin', pause);
    updatesTrack.addEventListener('focusout', resume);
    updatesTrack.addEventListener('touchstart', pause, { passive: true });
    updatesTrack.addEventListener('touchend', resume, { passive: true });

    window.setInterval(() => {
      if (!updatesPaused) scrollUpdates(1);
    }, 3500);
  }
}

const masterplanSlides = document.querySelectorAll('.masterplan-slide');
const masterplanDots = document.querySelectorAll('[data-mp-dot]');

if (masterplanSlides.length > 1) {
  let activeMp = 0;
  let mpPaused = false;
  const masterplanSlider = document.getElementById('masterplan-slider');

  const showMpSlide = idx => {
    activeMp = idx % masterplanSlides.length;
    masterplanSlides.forEach((s, i) => s.classList.toggle('is-active', i === activeMp));
    masterplanDots.forEach((d, i) => d.classList.toggle('is-active', i === activeMp));
  };

  masterplanDots.forEach(dot => {
    dot.addEventListener('click', () => showMpSlide(Number(dot.dataset.mpDot)));
  });

  if (masterplanSlider && !reduceMotion) {
    masterplanSlider.addEventListener('mouseenter', () => { mpPaused = true; });
    masterplanSlider.addEventListener('mouseleave', () => { mpPaused = false; });
    window.setInterval(() => {
      if (!mpPaused) showMpSlide(activeMp + 1);
    }, 4500);
  }
}
