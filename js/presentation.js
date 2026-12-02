/**
 * Presentation Mode Disabled
 * Membersihkan sesi presentasi yang mungkin tersisa di browser
 */
(function() {
  try {
    sessionStorage.removeItem('vokasi_presentation_active');
    sessionStorage.removeItem('vokasi_presentation_step');
    sessionStorage.removeItem('vokasi_presentation_minimized');
    const pill = document.getElementById('presentation-trigger-pill');
    if (pill) pill.remove();
    const hud = document.getElementById('presentation-hud');
    if (hud) hud.remove();
  } catch (e) {}
})();
