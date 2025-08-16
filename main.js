
// Քո Apps Script Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/......../exec";

(async function logVisit() {
  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userAgent: navigator.userAgent,
        referrer: document.referrer
      })
    });
  } catch (err) {
    console.warn("Log failed", err);
  }
})();
