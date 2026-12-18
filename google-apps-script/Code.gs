/**
 * Google Apps Script Web App for The Westin Residences Gurugram Lead Form
 * Routes every lead to:
 *   1. Google Sheets (active spreadsheet)
 *   2. Email notification (MailApp)
 *   3. Zoho CRM Leads API (or Zoho Flow / Webhook)
 *
 * Setup:
 *   1. Open your target Google Sheet -> Extensions -> Apps Script -> paste this file.
 *   2. In Project Settings -> Script Properties, set:
 *        NOTIFY_EMAIL        = your-sales-email@example.com
 *        ZOHO_WEBHOOK_URL    = (optional) Zoho Flow / Zoho CRM webhook URL
 *        ZOHO_REFRESH_TOKEN  = (optional) Zoho OAuth refresh token for direct CRM v2 API
 *        ZOHO_CLIENT_ID      = (optional) Zoho OAuth client ID
 *        ZOHO_CLIENT_SECRET  = (optional) Zoho OAuth client secret
 *        ZOHO_ACCOUNTS_URL   = https://accounts.zoho.in (or .com)
 *        ZOHO_API_DOMAIN     = https://www.zohoapis.in (or .com)
 *   3. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 *   4. Copy the Web App URL into index.html `data-lead-endpoint="..."` on <form class="enquiry-form">.
 */

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(e.postData.contents || '{}');
    appendToSheet_(data);
    sendNotificationEmail_(data);
    pushToZoho_(data);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function appendToSheet_(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp',
      'Full Name',
      'Country Code',
      'Mobile',
      'Full Phone',
      'Email',
      'Preferred Residence',
      'Interest',
      'Budget',
      'Message',
      'Source URL'
    ]);
  }
  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.name || '',
    data.countryCode || '+91',
    data.phone || '',
    data.fullPhone || '',
    data.email || '',
    data.home || '',
    data.interest || '',
    data.budget || '',
    data.message || '',
    data.sourceUrl || ''
  ]);
}

function sendNotificationEmail_(data) {
  const props = PropertiesService.getScriptProperties();
  const recipient = props.getProperty('NOTIFY_EMAIL');
  if (!recipient) return;

  const subject = `New Westin Residences Lead: ${data.name || 'Enquiry'} (${data.home || 'General'})`;
  const body = [
    'New Private Concierge Enquiry received:',
    '',
    `Name: ${data.name || ''}`,
    `Phone: ${data.fullPhone || data.phone || ''}`,
    `Email: ${data.email || ''}`,
    `Preferred Residence: ${data.home || 'Not specified'}`,
    `Interest: ${data.interest || ''}`,
    `Budget: ${data.budget || 'Not specified'}`,
    `Message: ${data.message || ''}`,
    `Submitted At: ${data.submittedAt || ''}`,
    `Source: ${data.sourceUrl || ''}`
  ].join('\n');

  MailApp.sendEmail(recipient, subject, body);
}

function pushToZoho_(data) {
  const props = PropertiesService.getScriptProperties();
  const webhookUrl = props.getProperty('ZOHO_WEBHOOK_URL');

  if (webhookUrl) {
    UrlFetchApp.fetch(webhookUrl, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(data),
      muteHttpExceptions: true
    });
    return;
  }

  const refreshToken = props.getProperty('ZOHO_REFRESH_TOKEN');
  const clientId = props.getProperty('ZOHO_CLIENT_ID');
  const clientSecret = props.getProperty('ZOHO_CLIENT_SECRET');
  if (!refreshToken || !clientId || !clientSecret) return;

  const accountsUrl = props.getProperty('ZOHO_ACCOUNTS_URL') || 'https://accounts.zoho.in';
  const apiDomain = props.getProperty('ZOHO_API_DOMAIN') || 'https://www.zohoapis.in';

  const tokenRes = UrlFetchApp.fetch(`${accountsUrl}/oauth/v2/token`, {
    method: 'post',
    payload: {
      refresh_token: refreshToken,
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'refresh_token'
    }
  });
  const accessToken = JSON.parse(tokenRes.getContentText()).access_token;
  if (!accessToken) return;

  const nameParts = (data.name || '').trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : (nameParts[0] || 'Lead');
  const firstName = nameParts.length > 1 ? nameParts[0] : '';

  UrlFetchApp.fetch(`${apiDomain}/crm/v2/Leads`, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
    payload: JSON.stringify({
      data: [{
        First_Name: firstName,
        Last_Name: lastName,
        Email: data.email || '',
        Phone: data.fullPhone || data.phone || '',
        Lead_Source: 'Website - Westin Residences Gurugram',
        Description: `Preferred Residence: ${data.home || 'N/A'} | Interest: ${data.interest || 'N/A'} | Budget: ${data.budget || 'N/A'} | Message: ${data.message || ''}`
      }]
    }),
    muteHttpExceptions: true
  });
}
