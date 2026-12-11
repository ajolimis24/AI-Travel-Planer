/* ==========================================================================
   AI Travel Plan — Authentication & Session Controller
   ========================================================================== */

(function () {
  let currentUser = null;
  let authMode = 'login'; // 'login' | 'register'

  const els = {};

  function cacheElements() {
    els.authModal = document.getElementById('authModal');
    els.closeAuthModalBtn = document.getElementById('closeAuthModalBtn');
    els.authModalTitle = document.getElementById('authModalTitle');
    els.authModalSubtitle = document.getElementById('authModalSubtitle');
    els.authTabLogin = document.getElementById('authTabLogin');
    els.authTabRegister = document.getElementById('authTabRegister');
    els.authNameGroup = document.getElementById('authNameGroup');
    els.authFullName = document.getElementById('authFullName');
    els.authEmail = document.getElementById('authEmail');
    els.authPassword = document.getElementById('authPassword');
    els.authForm = document.getElementById('authForm');
    els.authSubmitBtn = document.getElementById('authSubmitBtn');
    els.authError = document.getElementById('authError');
    els.fillDemoAccountBtn = document.getElementById('fillDemoAccountBtn');
  }

  function init() {
    cacheElements();
    if (!els.authForm) return;

    els.authTabLogin.addEventListener('click', () => setMode('login'));
    els.authTabRegister.addEventListener('click', () => setMode('register'));
    els.closeAuthModalBtn.addEventListener('click', closeModal);
    els.authModal.addEventListener('click', (e) => {
      if (e.target === els.authModal) closeModal();
    });

    els.fillDemoAccountBtn.addEventListener('click', () => {
      setMode('login');
      els.authEmail.value = 'ananya@aitravelplan.app';
      els.authPassword.value = 'Travel@2027';
      els.authError.classList.add('hidden');
    });

    els.authForm.addEventListener('submit', handleSubmit);

    window.addEventListener('auth:unauthorized', () => {
      currentUser = null;
      window.dispatchEvent(new CustomEvent('auth:changed', { detail: { user: null } }));
    });
  }

  function setMode(mode) {
    authMode = mode;
    const isRegister = mode === 'register';

    els.authNameGroup.classList.toggle('hidden', !isRegister);
    els.authFullName.required = isRegister;
    els.authModalTitle.textContent = isRegister ? 'Create your account' : 'Welcome back';
    els.authModalSubtitle.textContent = isRegister
      ? 'Sign up to save trips, budgets, and AI itineraries.'
      : 'Sign in to sync your trips and saved destinations.';
    els.authSubmitBtn.textContent = isRegister ? 'Create Account' : 'Sign In';

    els.authTabLogin.className = isRegister
      ? 'flex-1 py-2 text-xs font-semibold rounded-lg text-muted hover:text-ink'
      : 'flex-1 py-2 text-xs font-semibold rounded-lg bg-white text-ink shadow-xs';
    els.authTabRegister.className = isRegister
      ? 'flex-1 py-2 text-xs font-semibold rounded-lg bg-white text-ink shadow-xs'
      : 'flex-1 py-2 text-xs font-semibold rounded-lg text-muted hover:text-ink';
    els.authError.classList.add('hidden');
  }

  function openModal(mode = 'login') {
    setMode(mode);
    els.authModal.classList.remove('hidden');
    els.authModal.classList.add('flex');
    els.authEmail.focus();
  }

  function closeModal() {
    els.authModal.classList.add('hidden');
    els.authModal.classList.remove('flex');
    els.authError.classList.add('hidden');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    els.authError.classList.add('hidden');

    const email = els.authEmail.value.trim();
    const password = els.authPassword.value;
    const fullName = els.authFullName.value.trim();

    if (authMode === 'register' && fullName.length < 2) {
      return showError('Please enter your full name (at least 2 characters).');
    }
    if (!email || !email.includes('@')) {
      return showError('Please enter a valid email address.');
    }
    if (!password || password.length < 6) {
      return showError('Password must be at least 6 characters.');
    }

    els.authSubmitBtn.disabled = true;
    const originalText = els.authSubmitBtn.textContent;
    els.authSubmitBtn.textContent = authMode === 'register' ? 'Creating account...' : 'Signing in...';

    try {
      const authData = authMode === 'register'
        ? await window.ApiService.auth.register({ fullName, email, password })
        : await window.ApiService.auth.login({ email, password });

      window.ApiService.setToken(authData.token);
      currentUser = authData.user;
      closeModal();
      els.authForm.reset();
      window.dispatchEvent(new CustomEvent('auth:changed', { detail: { user: currentUser } }));
    } catch (err) {
      showError(err.message || 'Authentication failed. Please try again.');
    } finally {
      els.authSubmitBtn.disabled = false;
      els.authSubmitBtn.textContent = originalText;
    }
  }

  function showError(msg) {
    els.authError.textContent = msg;
    els.authError.classList.remove('hidden');
  }

  async function restoreSession() {
    if (!window.ApiService.getToken()) {
      currentUser = null;
      return null;
    }
    try {
      currentUser = await window.ApiService.auth.me();
      return currentUser;
    } catch (_) {
      window.ApiService.setToken(null);
      currentUser = null;
      return null;
    }
  }

  async function logout() {
    try {
      await window.ApiService.auth.logout();
    } catch (_) {
      // Stateless JWT logout
    }
    window.ApiService.setToken(null);
    currentUser = null;
    window.dispatchEvent(new CustomEvent('auth:changed', { detail: { user: null } }));
  }

  window.AuthController = {
    init,
    openModal,
    closeModal,
    restoreSession,
    logout,
    getUser: () => currentUser,
    isAuthenticated: () => Boolean(currentUser)
  };
})();
