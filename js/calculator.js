const numFmt = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0
});

/* ---------- About Read More / Read Less ---------- */
const aboutToggle = document.getElementById('about-toggle');
const aboutMore = document.getElementById('about-more');
if (aboutToggle && aboutMore) {
  aboutToggle.addEventListener('click', () => {
    const expanded = aboutToggle.getAttribute('aria-expanded') === 'true';
    aboutMore.hidden = expanded;
    aboutToggle.setAttribute('aria-expanded', String(!expanded));
    aboutToggle.textContent = expanded ? 'Read more' : 'Read less';
  });
}

/* ---------- Floor Plan Unit Converter (sq.ft / sq.yd / sq.m) ---------- */
const unitButtons = document.querySelectorAll('[data-unit-btn]');
const areaNodes = document.querySelectorAll('[data-area-sqft]');
const UNIT_META = {
  sqft: { factor: 1, label: 'sq ft' },
  sqyd: { factor: 1 / 9, label: 'sq yd' },
  sqm: { factor: 0.092903, label: 'sq m' }
};

if (unitButtons.length && areaNodes.length) {
  for (const btn of unitButtons) {
    btn.addEventListener('click', () => {
      const unit = btn.dataset.unitBtn;
      const meta = UNIT_META[unit] || UNIT_META.sqft;
      unitButtons.forEach(item => item.setAttribute('aria-pressed', String(item === btn)));
      for (const node of areaNodes) {
        const sqft = Number(node.dataset.areaSqft);
        const converted = Math.round(sqft * meta.factor);
        node.textContent = numFmt.format(converted);
        const unitLabel = node.nextElementSibling;
        if (unitLabel && unitLabel.matches('[data-unit-label]')) {
          unitLabel.textContent = meta.label;
        }
      }
    });
  }
}
