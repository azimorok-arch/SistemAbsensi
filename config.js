/**
 * Konfigurasi Frontend Terpisah (Hosting di Domain / Subdomain Sendiri)
 *
 * Isi API_URL dengan Web app URL dari Google Apps Script Anda
 * (hasil Deploy -> Web app, akhiran /exec).
 */
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyzuUiSey8ztWN7ZwYTHcp2wqkPPejd5GII2hrhZ2v46HnNcnlKBme-kTUksXb5Q8Wx/exec',

  // Opsional: hanya diisi jika Anda menyetel Script Property "FRONTEND_API_TOKEN" di Apps Script
  API_TOKEN: '',
};
