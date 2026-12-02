/* Tamil Classes page: class details from config.js + "register your interest" form (Netlify Forms) */
(function () {
  const { CFG, t, esc, $, onLang, sendForm } = MTS;
  const info = CFG.tamilClasses || {};
  onLang(() => {
    $('#classInfo').innerHTML = [['cDay', 'day'], ['cTime', 'time'], ['cVenue', 'venue'], ['cAges', 'ages'], ['cFees', 'fees']]
      .map(([k, f]) => `<dt>${t(k)}</dt><dd${info[f] ? '' : ' class="tba"'}>${esc(info[f] || t('tba'))}</dd>`).join('');
  });
  const form = $('#classForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    sendForm(form, $('#csend'), $('#cmsg'), 'classThanks', 'sendRegister');
  });
})();
