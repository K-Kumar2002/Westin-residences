const enquiryForm = document.querySelector('.enquiry-form');
const submitButton = enquiryForm.querySelector('button[type="submit"]');
const formStatus = enquiryForm.querySelector('.form-status');
const privacyDialog = document.querySelector('.privacy-dialog');
const phoneField = enquiryForm.elements.phone;

phoneField.addEventListener('input', () => {
  const phone = phoneField.value.trim();
  phoneField.setCustomValidity(phone && !/^[0-9+()\s-]{8,24}$/u.test(phone) ? 'Enter a valid phone number.' : '');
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
  formStatus.textContent = 'Please check the highlighted fields before previewing your enquiry.';
}, true);

enquiryForm.addEventListener('input', () => {
  formStatus.textContent = '';
});

enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  // Backend integration point: connect a secure enquiry service before accepting live submissions.
  formStatus.textContent = 'Preview ready. This page is not connected to a service, so your enquiry was not sent or stored.';
});

submitButton.disabled = false;
