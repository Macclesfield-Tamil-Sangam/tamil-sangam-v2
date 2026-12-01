/* Login page, with a separate "Forgot password" form that asks for the email */
(function () {
  const { t, $ } = MTS, A = MTS_AUTH;
  const qs = new URLSearchParams(location.search);
  if (A.session && !qs.get('reset')) location.replace('/account.html');
  const loginForm = $('#loginForm'), resetForm = $('#resetForm');
  const msg = $('#lmsg'), btn = $('#lbtn'), rmsg = $('#rmsg'), rbtn = $('#rbtn');
  const show = (el, text, ok) => { el.textContent = text; el.className = 'form-msg ' + (ok ? 'ok' : 'err'); };
  const validEmail = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);

  function openReset(prefill) {
    loginForm.classList.add('hidden'); resetForm.classList.remove('hidden');
    if (prefill) $('#re').value = prefill;
    setTimeout(() => $('#re').focus(), 50);
  }
  function openLogin() {
    resetForm.classList.add('hidden'); loginForm.classList.remove('hidden');
    rmsg.className = 'form-msg hidden'; rbtn.disabled = false;
  }

  const pre = qs.get('email');
  if (pre) { $('#le').value = pre; $('#re').value = pre; setTimeout(() => $('#lw').focus(), 50); }
  if (qs.get('changed')) show(msg, t('passwordChangedLogin'), true);

  const authErr = sessionStorage.getItem('mts-auth-error');
  if (authErr) sessionStorage.removeItem('mts-auth-error');
  if (qs.get('reset')) {
    openReset(pre);
    if (authErr === 'LINK_EXPIRED') show(rmsg, t('resetLinkExpired'));
  } else if (authErr) {
    show(msg, authErr === 'LINK_EXPIRED' ? t('resetLinkExpired') : authErr);
  }

  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    btn.disabled = true;
    try {
      await A.signIn($('#le').value.trim(), $('#lw').value);
      const back = qs.get('next');
      location.href = back && back.startsWith('/') && !back.startsWith('//') ? back : '/account.html';
    } catch (err) {
      console.error(err);
      show(msg, /confirm/i.test(err.message) || err.code === 'email_not_confirmed' ? t('notConfirmed') : err.status === 400 ? t('wrongLogin') : t('fError'));
      btn.disabled = false;
    }
  });

  $('#forgotLink').addEventListener('click', e => { e.preventDefault(); openReset($('#le').value.trim()); });
  $('#backLogin').addEventListener('click', e => { e.preventDefault(); openLogin(); });

  resetForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = $('#re').value.trim();
    if (!validEmail(email)) { $('#re').focus(); return show(rmsg, t('enterValidEmail')); }
    rbtn.disabled = true;
    try { await A.resetPassword(email); } catch (err) { console.error(err); }
    show(rmsg, t('resetSent'), true);   // same message either way, so nobody can test which emails have accounts
  });
})();
