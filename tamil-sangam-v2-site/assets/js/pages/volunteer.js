/* Volunteer page: sign-up form sent through Netlify Forms */
(function () {
  const { t, $, sendForm } = MTS;
  const form = $('#volForm'), msg = $('#vmsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (!form.querySelector('input[name="help_with"]:checked')) {
      msg.textContent = t('pickArea'); msg.className = 'form-msg err';
      return $('#volAreas input').focus();
    }
    sendForm(form, $('#vsend'), msg, 'volThanks', 'sendVolunteer');
  });
})();
