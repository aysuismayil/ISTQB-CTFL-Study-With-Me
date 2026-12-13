(function () {
  'use strict';
  const el = id => document.getElementById(id);
  const dialog = el('auth-dialog');
  const form = el('auth-form');
  const pass = el('auth-pass');
  const confirm = el('auth-confirm');
  const email = el('auth-email');
  const home = new URL('./', location.href).href;
  const key = 'ctfl-auth-' + new URL(studyConfig.url).hostname.split('.')[0];
  const titles = { login: 'Log in', signup: 'Sign up', forgot: 'Send reset email',
    reset: 'Set new password', verify: 'Confirm email', recover: 'Open password reset' };
  let mode, client, loading, busy = false, token;

  function showMessage(text, error = false) {
    el('auth-message').classList.toggle('error', error);
    el('auth-message').textContent = text;
  }

  function describe(error) {
    const messages = {
      pkce_code_verifier_not_found: 'Open the link in the same browser where you requested it, or request a new link.',
      invalid_credentials: 'Incorrect email or password. Try again or reset your password.',
      email_not_confirmed: 'Please confirm your email before logging in.',
      weak_password: 'Use a longer password with a mix of characters.',
      user_already_exists: 'This email is already registered. Log in or reset your password.',
      email_exists: 'This email is already registered. Log in or reset your password.',
      otp_expired: 'This link expired or has already been used. Request a fresh link.',
      over_email_send_rate_limit: 'Too many emails requested. Please wait and try again.',
      same_password: 'Choose a password different from your old one.',
      provider_disabled: 'Google login is unavailable. Try email instead.'
    };
    return messages[error.code] || (error.status === 429 ? 'Please wait before trying again.'
      : error.status >= 400 && error.status < 500 ? error.message
      : 'Could not connect. Check your connection and try again.');
  }

  function show(next) {
    mode = next;
    const main = mode === 'login' || mode === 'signup';
    const create = mode === 'signup' || mode === 'reset';
    const checking = mode === 'verify' || mode === 'recover';
    el('auth-title').textContent = el('auth-submit').textContent = titles[mode];
    el('auth-intro').textContent = checking ? 'Continue only if you requested this email.'
      : mode === 'forgot' ? 'Enter your email to receive a password reset link.'
      : mode === 'reset' ? 'Choose a new password for your account.'
      : 'Sign in to save your progress on all your devices.';
    el('auth-options').hidden = !main;
    el('login-tab').setAttribute('aria-pressed', String(mode === 'login'));
    el('signup-tab').setAttribute('aria-pressed', String(mode === 'signup'));
    el('auth-name').parentElement.hidden = mode !== 'signup';
    email.disabled = email.parentElement.hidden = checking || mode === 'reset';
    pass.disabled = el('credentials').hidden = !main && !create;
    confirm.disabled = confirm.parentElement.hidden = el('rules').hidden = !create;
    pass.autocomplete = create ? 'new-password' : 'current-password';
    pass.minLength = create ? 8 : 1;
    if (create) pass.setAttribute('aria-describedby', 'rules');
    else pass.removeAttribute('aria-describedby');
    pass.value = confirm.value = el('strength').textContent = '';
    pass.type = confirm.type = 'password';
    el('show-pass').checked = false;
    el('forgot').hidden = mode !== 'login';
    el('back-login').hidden = main || mode === 'reset';
    el('guest').hidden = !el('member').hidden;
    showMessage('');
    if (!dialog.open) dialog.showModal();
    (checking ? el('auth-submit') : mode === 'reset' ? pass : email).focus();
  }

  function sessionChanged(session) {
    const user = session?.user;
    el('guest-note').hidden = el('login').hidden = !!user;
    el('member').hidden = !user;
    el('email-label').textContent = user?.email || '';
    el('initial').textContent = (user?.email || '').slice(0, 1).toUpperCase();
    if (user) StudySync.connect(client, user.id);
    else {
      const wasMember = Progress.current !== Progress.guest;
      StudySync.disconnect();
      if (wasMember && location.hash.startsWith('#/quiz/')) location.hash = '#/quizzes';
    }
  }

  // Guest visits need no CDN or auth request. Pin and verify the SDK bytes.
  function loadSDK() {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.89.0/dist/umd/supabase.js';
      script.crossOrigin = 'anonymous';
      script.integrity = 'sha384-sddcMIX7Ar6auuLM3TihDPYO6uOeMYsjtmZKfi8V83eeqdFWdnpAtk90odEwbXjh';
      script.onload = resolve;
      script.onerror = () => reject(new Error('SDK unavailable'));
      document.head.appendChild(script);
    });
  }

  async function init() {
    if (!window.supabase) await loadSDK();
    client = window.supabase.createClient(studyConfig.url, studyConfig.key, {
      auth: { storageKey: key, flowType: 'pkce', detectSessionInUrl: false }
    });
    client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        sessionChanged(session);
      }
    });
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    sessionChanged(data.session);
    return client.auth;
  }

  async function run(action) {
    if (busy) return;
    busy = true;
    dialog.setAttribute('aria-busy', 'true');
    dialog.querySelectorAll('button:not(#close-auth)').forEach(button => { button.disabled = true; });
    showMessage('Please wait…');
    try {
      loading ||= init().catch(error => { loading = null; throw error; });
      await action(await loading);
    } catch (error) {
      if (!dialog.open) show('login');
      showMessage(describe(error), true);
    } finally {
      busy = false;
      dialog.removeAttribute('aria-busy');
      dialog.querySelectorAll('button').forEach(button => { button.disabled = false; });
    }
  }

  async function checked(request) {
    const { data, error } = await request;
    if (error) throw error;
    return data;
  }

  form.onsubmit = event => {
    event.preventDefault();
    if (!confirm.disabled && pass.value !== confirm.value) {
      showMessage('Passwords do not match.', true);
      confirm.focus();
      return;
    }
    const credentials = { email: email.value.trim(), password: pass.value };
    run(async auth => {
      switch (mode) {
        case 'login':
          await checked(auth.signInWithPassword(credentials));
          dialog.close();
          break;
        case 'signup': {
          const data = await checked(auth.signUp({ ...credentials, options: {
            emailRedirectTo: home, data: { name: el('auth-name').value.trim() }
          } }));
          if (data.session) return dialog.close();
          show('login');
          showMessage('Check your inbox to confirm your email. Already registered? Log in or reset your password.');
          break;
        }
        case 'forgot':
          await checked(auth.resetPasswordForEmail(credentials.email, { redirectTo: home }));
          show('login');
          showMessage('If an account exists, a reset link will arrive by email.');
          break;
        case 'verify':
        case 'recover':
          await checked(auth.verifyOtp({ token_hash: token, type: mode === 'recover' ? 'recovery' : 'email' }));
          token = null;
          if (mode === 'recover') show('reset');
          else dialog.close();
          break;
        case 'reset':
          await checked(auth.updateUser({ password: credentials.password }));
          dialog.close();
          el('sync-status').textContent = 'Password updated';
      }
    });
  };

  el('google-login').onclick = () => run(async auth => {
    await checked(auth.signInWithOAuth({ provider: 'google', options: { redirectTo: home } }));
  });
  el('login').onclick = el('login-tab').onclick = el('back-login').onclick = () => show('login');
  el('join').onclick = el('signup-tab').onclick = () => show('signup');
  el('forgot').onclick = () => show('forgot');
  el('close-auth').onclick = el('guest').onclick = () => dialog.close();
  dialog.onclose = () => form.reset();
  el('show-pass').onchange = event => {
    pass.type = confirm.type = event.target.checked ? 'text' : 'password';
  };
  pass.oninput = () => {
    const size = pass.value.length;
    el('strength').textContent = !size ? '' : size < 8 ? 'Too short.' : size < 14 ? 'Fair length.' : 'Good length.';
  };
  el('logout').onclick = async () => {
    const button = el('logout');
    button.disabled = true;
    try {
      if (!await StudySync.flush() && !window.confirm('Sync is unavailable. Sign out and discard unsynced progress?')) return;
      await checked(client.auth.signOut({ scope: 'local' }));
      button.parentElement.parentElement.open = false;
      el('login').focus();
    } catch (error) {
      el('sync-status').textContent = 'Sign out failed. Please retry.';
    } finally { button.disabled = false; }
  };

  // Keep auth callbacks out of the site's hash router and browser history.
  const params = new URLSearchParams(location.search);
  const hash = new URLSearchParams(location.hash.slice(1));
  token = params.get('token_hash');
  const code = params.get('code');
  const failed = params.has('error') || hash.has('error');
  if (token || code || failed) history.replaceState(null, '', location.pathname);
  if (failed) {
    show('login');
    showMessage('Sign-in was cancelled or the link expired. Please try again.', true);
  } else if (token) {
    show(params.get('type') === 'recovery' ? 'recover' : 'verify');
  } else if (code) {
    // Default Supabase emails and Google both return a PKCE code. The SDK
    // remembers which flow created the verifier in this browser.
    run(async auth => {
      const data = await checked(auth.exchangeCodeForSession(code));
      if (data.redirectType === 'PASSWORD_RECOVERY') show('reset');
    });
  } else {
    let returning = false;
    try { returning = !!localStorage.getItem(key); } catch (_) { /* Private browsing */ }
    if (returning) {
      // An SDK outage must not block guest study with a modal on every load.
      function restore() {
        if (!loading) loading = init();
        loading.catch(() => {
          loading = null;
          el('guest-note').firstChild.textContent = 'Unable to reconnect. Guest progress stays on this device. ';
          window.addEventListener('online', restore, { once: true });
        });
      }
      restore();
    }
  }
})();
