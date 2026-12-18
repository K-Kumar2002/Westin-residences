const enquiryForm = document.querySelector('.enquiry-form');
const submitButton = enquiryForm.querySelector('button[type="submit"]');
const formStatus = enquiryForm.querySelector('.form-status');
const privacyDialog = document.querySelector('.privacy-dialog');
const phoneField = enquiryForm.elements.phone;
const countryField = enquiryForm.elements.countryCode;

// Paste your deployed Google Apps Script Web App URL here (or in index.html data-lead-endpoint="...")
const LEAD_ENDPOINT = enquiryForm.dataset.leadEndpoint || '';

phoneField.addEventListener('input', () => {
  const digits = phoneField.value.replace(/\D/g, '');
  phoneField.setCustomValidity(phoneField.value.trim() && (digits.length < 7 || digits.length > 15) ? 'Enter a valid mobile number.' : '');
});

for (const link of document.querySelectorAll('[data-enquiry]')) {
  link.addEventListener('click', () => {
    const interest = enquiryForm.elements.interest;
    const matchingOption = [...interest.options].find(option => option.value === link.dataset.enquiry || option.text === link.dataset.enquiry);
    if (matchingOption) interest.value = matchingOption.value;
    if (link.dataset.home) enquiryForm.elements.home.value = link.dataset.home;
  });
}

document.querySelectorAll('[data-open-privacy]').forEach(trigger => {
  trigger.addEventListener('click', () => privacyDialog.showModal());
});
privacyDialog.addEventListener('click', event => {
  if (event.target === privacyDialog) privacyDialog.close();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && privacyDialog.open) privacyDialog.close();
});

enquiryForm.addEventListener('invalid', () => {
  formStatus.textContent = 'Please complete all required fields (Name, Mobile number, and Email address).';
}, true);

enquiryForm.addEventListener('input', () => {
  formStatus.textContent = '';
});

enquiryForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (enquiryForm.elements.website.value) return;

  const countryCode = countryField ? countryField.value : '+91';
  const rawPhone = phoneField.value.trim();
  const payload = {
    name: enquiryForm.elements.name.value.trim(),
    countryCode,
    phone: rawPhone,
    fullPhone: `${countryCode} ${rawPhone}`.trim(),
    email: enquiryForm.elements.email.value.trim(),
    home: enquiryForm.elements.home.value,
    interest: enquiryForm.elements.interest.value,
    budget: enquiryForm.elements.budget ? enquiryForm.elements.budget.value : '',
    message: enquiryForm.elements.message.value.trim(),
    sourceUrl: window.location.href,
    submittedAt: new Date().toISOString()
  };

  if (!LEAD_ENDPOINT) {
    formStatus.textContent = 'Form validated. Add your Google Apps Script Web App URL in data-lead-endpoint (see google-apps-script/Code.gs) to route leads to Google Sheets, Email & Zoho CRM.';
    return;
  }

  submitButton.disabled = true;
  const originalLabel = submitButton.textContent;
  submitButton.textContent = 'Submitting...';

  try {
    const response = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    unlockFloorPlans();
    enquiryForm.reset();
    if (countryField) countryField.value = '+91';
    if (enquiryForm.elements.consent) enquiryForm.elements.consent.checked = true;
    formStatus.textContent = 'Thank you. Your private enquiry has been received by our advisory desk.';
  } catch (error) {
    console.error('Lead submission failed:', error);
    formStatus.textContent = 'Unable to submit right now. Please message us on WhatsApp or call our advisory desk.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalLabel;
  }
});

submitButton.disabled = false;

const planUnlockDialog = document.querySelector('.plan-unlock-dialog');
const planUnlockForm = document.querySelector('.plan-unlock-form');
const planUnlockStatus = document.querySelector('.plan-unlock-status');
let pendingPlanTrigger = null;

function unlockFloorPlans() {
  document.body.classList.add('plans-unlocked');
  try {
    localStorage.setItem('westin_plans_unlocked', '1');
  } catch {}
}

try {
  if (localStorage.getItem('westin_plans_unlocked') === '1') {
    document.body.classList.add('plans-unlocked');
  }
} catch {}

window.addEventListener('plan-unlock-required', event => {
  pendingPlanTrigger = event.detail?.trigger || null;
  if (planUnlockDialog && !planUnlockDialog.open) planUnlockDialog.showModal();
});

if (planUnlockDialog && planUnlockForm) {
  const unlockPhone = planUnlockForm.elements.phone;
  unlockPhone.addEventListener('input', () => {
    const digits = unlockPhone.value.replace(/\D/g, '');
    unlockPhone.setCustomValidity(unlockPhone.value.trim() && (digits.length < 7 || digits.length > 15) ? 'Enter a valid mobile number.' : '');
  });

  planUnlockDialog.addEventListener('click', event => {
    if (event.target === planUnlockDialog) planUnlockDialog.close();
  });

  planUnlockForm.addEventListener('submit', event => {
    event.preventDefault();
    const countryCode = planUnlockForm.elements.countryCode?.value || '+91';
    const rawPhone = unlockPhone.value.trim();
    const payload = {
      name: planUnlockForm.elements.name.value.trim(),
      countryCode,
      phone: rawPhone,
      fullPhone: `${countryCode} ${rawPhone}`.trim(),
      email: '',
      home: pendingPlanTrigger?.dataset?.home || '',
      interest: 'Floor Plan Unlock',
      budget: '',
      message: pendingPlanTrigger?.dataset?.caption || 'Unlocked floor plans',
      sourceUrl: window.location.href,
      submittedAt: new Date().toISOString()
    };

    if (LEAD_ENDPOINT) {
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }

    unlockFloorPlans();
    if (planUnlockStatus) planUnlockStatus.textContent = '';
    planUnlockDialog.close();
    if (pendingPlanTrigger) {
      window.dispatchEvent(new CustomEvent('plan-unlocked', { detail: { trigger: pendingPlanTrigger } }));
      pendingPlanTrigger = null;
    }
  });
}
