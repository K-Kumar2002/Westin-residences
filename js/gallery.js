const imageDialog = document.querySelector('.image-dialog');
const preview = imageDialog.querySelector('img');
const caption = imageDialog.querySelector('#image-dialog-caption');
const previousButton = imageDialog.querySelector('.image-previous');
const nextButton = imageDialog.querySelector('.image-next');
let activeTrigger;
let initialTrigger;
let savedScrollY = 0;

function getVisibleImageTriggers() {
  return [...document.querySelectorAll('[data-image]')]
    .filter(trigger => !trigger.disabled && trigger.getClientRects().length > 0);
}

function restoreScrollPosition() {
  window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    initialTrigger?.focus({ preventScroll: true });
  });
}

function showImage(trigger) {
  const wasOpen = imageDialog.open;
  if (!wasOpen) {
    savedScrollY = window.scrollY;
    initialTrigger = trigger;
  }
  activeTrigger = trigger;
  const altText = trigger.querySelector('img')?.alt || '';
  const baseCaption = trigger.dataset.caption || altText;
  preview.classList.remove('is-zoomed');
  preview.src = trigger.dataset.image;
  preview.alt = altText || baseCaption;
  caption.textContent = altText && baseCaption && !altText.toLowerCase().includes(baseCaption.toLowerCase())
    ? `${baseCaption} · ${altText}`
    : baseCaption;
  if (!wasOpen) {
    imageDialog.showModal();
    if (!history.state?.lightbox) {
      history.pushState({ lightbox: true }, '');
    }
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  }
}

function moveImage(direction) {
  const triggers = getVisibleImageTriggers();
  if (triggers.length < 2) return;
  const index = triggers.indexOf(activeTrigger);
  const nextIndex = (index + direction + triggers.length) % triggers.length;
  showImage(triggers[nextIndex]);
}

preview.addEventListener('click', () => {
  preview.classList.toggle('is-zoomed');
});

document.querySelectorAll('[data-image]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    if (trigger.closest('.plan-cards') && !trigger.dataset.freePlan && !document.body.classList.contains('plans-unlocked')) {
      window.dispatchEvent(new CustomEvent('plan-unlock-required', { detail: { trigger } }));
      return;
    }
    showImage(trigger);
  });
});

window.addEventListener('plan-unlocked', event => {
  if (event.detail?.trigger) showImage(event.detail.trigger);
});

previousButton.addEventListener('click', () => moveImage(-1));
nextButton.addEventListener('click', () => moveImage(1));

imageDialog.addEventListener('click', event => {
  if (event.target === imageDialog) imageDialog.close();
});

imageDialog.addEventListener('close', () => {
  preview.classList.remove('is-zoomed');
  if (history.state?.lightbox) {
    history.back();
  }
  restoreScrollPosition();
});

window.addEventListener('popstate', () => {
  if (imageDialog.open) {
    imageDialog.close();
    restoreScrollPosition();
  }
});

document.addEventListener('keydown', event => {
  if (!imageDialog.open) return;
  if (event.key === 'Escape') {
    imageDialog.close();
    return;
  }
  if (event.key === 'ArrowLeft') moveImage(-1);
  if (event.key === 'ArrowRight') moveImage(1);
});
