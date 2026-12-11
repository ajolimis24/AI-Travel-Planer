/* ==========================================================================
   AI Travel Plan — Full-Stack Application Controller
   ========================================================================== */

(function () {
  const PAGE_TITLES = {
    dashboard: 'Dashboard',
    planner: 'AI Trip Planner',
    explore: 'Explore Destinations',
    trips: 'My Trips',
    budget: 'Budget Planner',
    saved: 'Saved Places',
    settings: 'Settings'
  };

  const state = {
    activeNav: 'dashboard',
    searchQuery: '',
    destinations: [],
    exploreDestinations: [],
    trips: [],
    savedDestinations: [],
    notifications: [...(window.AppData?.notifications || [])],
    activeModalDestId: null,
    activeModalTripId: null,
    lastGeneratedPlan: null,
    lastPlannerPayload: null
  };

  const el = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    openSidebarBtn: document.getElementById('openSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    pageTitle: document.getElementById('pageTitle'),
    greetingText: document.getElementById('greetingText'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    mobileSearchBtn: document.getElementById('mobileSearchBtn'),
    mobileSearchContainer: document.getElementById('mobileSearchContainer'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    notificationBtn: document.getElementById('notificationBtn'),
    notificationDot: document.getElementById('notificationDot'),
    notificationDropdown: document.getElementById('notificationDropdown'),
    notificationList: document.getElementById('notificationList'),
    markNotificationsReadBtn: document.getElementById('markNotificationsReadBtn'),
    topSignInBtn: document.getElementById('topSignInBtn'),
    topProfileContainer: document.getElementById('topProfileContainer'),
    topAvatarInitial: document.getElementById('topAvatarInitial'),
    topUserName: document.getElementById('topUserName'),
    dropdownUserName: document.getElementById('dropdownUserName'),
    dropdownUserEmail: document.getElementById('dropdownUserEmail'),
    dropdownLogoutBtn: document.getElementById('dropdownLogoutBtn'),
    profileDropdownBtn: document.getElementById('profileDropdownBtn'),
    profileDropdown: document.getElementById('profileDropdown'),
    sidebarAvatarInitial: document.getElementById('sidebarAvatarInitial'),
    sidebarUserName: document.getElementById('sidebarUserName'),
    sidebarUserSub: document.getElementById('sidebarUserSub'),
    sidebarAuthActionBtn: document.getElementById('sidebarAuthActionBtn'),
    sidebarSavedBadge: document.getElementById('sidebarSavedBadge'),
    heroStartPlanningBtn: document.getElementById('heroStartPlanningBtn'),
    quickPlannerSection: document.getElementById('quickPlannerSection'),
    quickTripForm: document.getElementById('quickTripForm'),
    quickSubmitBtn: document.getElementById('quickSubmitBtn'),
    qtDestination: document.getElementById('qtDestination'),
    qtStartDate: document.getElementById('qtStartDate'),
    qtDuration: document.getElementById('qtDuration'),
    qtTravelers: document.getElementById('qtTravelers'),
    qtBudget: document.getElementById('qtBudget'),
    quickFormError: document.getElementById('quickFormError'),
    destinationsGrid: document.getElementById('destinationsGrid'),
    destinationsEmptyState: document.getElementById('destinationsEmptyState'),
    upcomingTripsGrid: document.getElementById('upcomingTripsGrid'),
    tripsEmptyState: document.getElementById('tripsEmptyState'),
    statTotalTrips: document.getElementById('statTotalTrips'),
    statSavedCount: document.getElementById('statSavedCount'),
    statPlannedBudget: document.getElementById('statPlannedBudget'),
    aiPlannerForm: document.getElementById('aiPlannerForm'),
    aiDestination: document.getElementById('aiDestination'),
    aiOrigin: document.getElementById('aiOrigin'),
    aiStartDate: document.getElementById('aiStartDate'),
    aiDuration: document.getElementById('aiDuration'),
    aiTravelers: document.getElementById('aiTravelers'),
    aiBudget: document.getElementById('aiBudget'),
    aiPace: document.getElementById('aiPace'),
    aiInterests: document.getElementById('aiInterests'),
    aiNotes: document.getElementById('aiNotes'),
    aiPlannerError: document.getElementById('aiPlannerError'),
    aiGenerateBtn: document.getElementById('aiGenerateBtn'),
    aiResultContainer: document.getElementById('aiResultContainer'),
    exploreKeyword: document.getElementById('exploreKeyword'),
    exploreCategory: document.getElementById('exploreCategory'),
    exploreMaxBudget: document.getElementById('exploreMaxBudget'),
    exploreFilterBtn: document.getElementById('exploreFilterBtn'),
    exploreGrid: document.getElementById('exploreGrid'),
    myTripsList: document.getElementById('myTripsList'),
    myTripsEmpty: document.getElementById('myTripsEmpty'),
    tripItineraryDrawer: document.getElementById('tripItineraryDrawer'),
    budgetTripSelect: document.getElementById('budgetTripSelect'),
    budgetDetailsContainer: document.getElementById('budgetDetailsContainer'),
    savedPlacesGrid: document.getElementById('savedPlacesGrid'),
    savedPlacesEmpty: document.getElementById('savedPlacesEmpty'),
    settingsAccountEmail: document.getElementById('settingsAccountEmail'),
    settingsApiStatus: document.getElementById('settingsApiStatus'),
    settingsAuthBtn: document.getElementById('settingsAuthBtn'),
    settingsCheckHealthBtn: document.getElementById('settingsCheckHealthBtn'),
    destinationModal: document.getElementById('destinationModal'),
    closeDestModalBtn: document.getElementById('closeDestModalBtn'),
    modalDestImg: document.getElementById('modalDestImg'),
    modalDestCountry: document.getElementById('modalDestCountry'),
    modalDestTitle: document.getElementById('modalDestTitle'),
    modalDestRating: document.getElementById('modalDestRating'),
    modalDestDesc: document.getElementById('modalDestDesc'),
    modalDestTags: document.getElementById('modalDestTags'),
    modalDestBudget: document.getElementById('modalDestBudget'),
    modalPlanHereBtn: document.getElementById('modalPlanHereBtn'),
    tripModal: document.getElementById('tripModal'),
    closeTripModalBtn: document.getElementById('closeTripModalBtn'),
    modalTripImg: document.getElementById('modalTripImg'),
    modalTripTitle: document.getElementById('modalTripTitle'),
    modalTripStatus: document.getElementById('modalTripStatus'),
    modalTripDates: document.getElementById('modalTripDates'),
    modalTripTravelers: document.getElementById('modalTripTravelers'),
    modalTripDuration: document.getElementById('modalTripDuration'),
    modalTripBudget: document.getElementById('modalTripBudget'),
    modalOpenFullTripBtn: document.getElementById('modalOpenFullTripBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  async function init() {
    window.AuthController.init();
    setDefaultDates();
    bindEvents();
    await window.AuthController.restoreSession();
    syncAuthUi();
    await Promise.all([loadDestinations(), loadUserScopedData(), checkBackendHealth()]);
    renderAll();
  }

  function setDefaultDates() {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    const future = date.toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    el.qtStartDate.value = future;
    el.qtStartDate.min = today;
    el.aiStartDate.value = future;
    el.aiStartDate.min = today;
  }

  function bindEvents() {
    el.openSidebarBtn.addEventListener('click', openSidebar);
    el.closeSidebarBtn.addEventListener('click', closeSidebar);
    el.sidebarBackdrop.addEventListener('click', closeSidebar);

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-nav'));
        closeSidebar();
        closeDropdowns();
      });
    });

    el.topSignInBtn.addEventListener('click', () => window.AuthController.openModal('login'));
    el.sidebarAuthActionBtn.addEventListener('click', () => {
      if (window.AuthController.isAuthenticated()) navigateTo('settings');
      else window.AuthController.openModal('login');
    });
    el.dropdownLogoutBtn.addEventListener('click', async () => {
      closeDropdowns();
      await window.AuthController.logout();
      showToast('Signed out.', 'info');
    });

    el.settingsAuthBtn.addEventListener('click', async () => {
      if (window.AuthController.isAuthenticated()) {
        await window.AuthController.logout();
        showToast('Signed out.', 'info');
      } else {
        window.AuthController.openModal('login');
      }
    });
    el.settingsCheckHealthBtn.addEventListener('click', checkBackendHealth);

    window.addEventListener('auth:changed', async () => {
      syncAuthUi();
      await Promise.all([loadDestinations(), loadUserScopedData()]);
      renderAll();
    });

    el.heroStartPlanningBtn.addEventListener('click', () => navigateTo('planner'));

    el.globalSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      el.mobileSearchInput.value = e.target.value;
      renderDestinations();
      renderTrips();
    });

    el.mobileSearchBtn.addEventListener('click', () => {
      el.mobileSearchContainer.classList.toggle('hidden');
      if (!el.mobileSearchContainer.classList.contains('hidden')) el.mobileSearchInput.focus();
    });

    el.mobileSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      el.globalSearchInput.value = e.target.value;
      renderDestinations();
      renderTrips();
    });

    el.notificationBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = el.notificationDropdown.classList.contains('hidden');
      closeDropdowns();
      if (willOpen) {
        el.notificationDropdown.classList.remove('hidden');
        el.notificationBtn.setAttribute('aria-expanded', 'true');
      }
    });

    el.markNotificationsReadBtn.addEventListener('click', () => {
      state.notifications = state.notifications.map((n) => ({ ...n, unread: false }));
      renderNotifications();
      showToast('All notifications marked as read.', 'info');
    });

    el.profileDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = el.profileDropdown.classList.contains('hidden');
      closeDropdowns();
      if (willOpen) {
        el.profileDropdown.classList.remove('hidden');
        el.profileDropdownBtn.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', (e) => {
      if (!el.notificationDropdown.contains(e.target) && !el.profileDropdown.contains(e.target)) {
        closeDropdowns();
      }
    });

    el.quickTripForm.addEventListener('submit', handleQuickTripSubmit);
    el.aiPlannerForm.addEventListener('submit', handleAiPlannerSubmit);
    el.exploreFilterBtn.addEventListener('click', handleExploreFilter);
    el.budgetTripSelect.addEventListener('change', (e) => loadBudgetForTrip(e.target.value));

    // Delegated card actions across Dashboard, Explore, Saved Places
    [el.destinationsGrid, el.exploreGrid, el.savedPlacesGrid].forEach((container) => {
      container.addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-action="toggle-fav"]');
        if (favBtn) return toggleFavourite(favBtn.getAttribute('data-id'));
        const viewBtn = e.target.closest('[data-action="view-dest"]');
        if (viewBtn) return openDestinationModal(viewBtn.getAttribute('data-id'));
      });
    });

    el.upcomingTripsGrid.addEventListener('click', (e) => {
      const viewTripBtn = e.target.closest('[data-action="view-trip"]');
      if (viewTripBtn) openTripModal(viewTripBtn.getAttribute('data-id'));
    });

    el.myTripsList.addEventListener('click', async (e) => {
      const delBtn = e.target.closest('[data-action="delete-trip"]');
      if (delBtn) return handleDeleteTrip(delBtn.getAttribute('data-id'));
      const itinBtn = e.target.closest('[data-action="open-itinerary"]');
      if (itinBtn) return openTripItinerary(itinBtn.getAttribute('data-id'));
    });

    el.closeDestModalBtn.addEventListener('click', closeDestinationModal);
    el.destinationModal.addEventListener('click', (e) => {
      if (e.target === el.destinationModal) closeDestinationModal();
    });

    el.modalPlanHereBtn.addEventListener('click', () => {
      const dest = state.destinations.find((d) => String(d.id) === String(state.activeModalDestId));
      closeDestinationModal();
      if (dest) {
        el.aiDestination.value = `${dest.name}, ${dest.country}`;
        el.aiBudget.value = dest.startingBudgetInr;
        navigateTo('planner');
        showToast(`Pre-filled AI Planner for ${dest.name}.`, 'info');
      }
    });

    el.closeTripModalBtn.addEventListener('click', closeTripModal);
    el.tripModal.addEventListener('click', (e) => {
      if (e.target === el.tripModal) closeTripModal();
    });
    el.modalOpenFullTripBtn.addEventListener('click', () => {
      const tripId = state.activeModalTripId;
      closeTripModal();
      navigateTo('trips');
      if (tripId) openTripItinerary(tripId);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDestinationModal();
        closeTripModal();
        closeDropdowns();
        closeSidebar();
      }
    });
  }

  function syncAuthUi() {
    const user = window.AuthController.getUser();
    const hour = new Date().getHours();
    const greetingPrefix = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    if (user) {
      const initial = (user.fullName || user.email || 'U').charAt(0).toUpperCase();
      const firstName = (user.fullName || 'Explorer').split(' ')[0];
      el.greetingText.textContent = `${greetingPrefix}, ${firstName} — ready for your next escape?`;
      el.topSignInBtn.classList.add('hidden');
      el.topProfileContainer.classList.remove('hidden');
      el.topAvatarInitial.textContent = initial;
      el.topUserName.textContent = firstName;
      el.dropdownUserName.textContent = user.fullName;
      el.dropdownUserEmail.textContent = user.email;
      el.sidebarAvatarInitial.textContent = initial;
      el.sidebarUserName.textContent = user.fullName;
      el.sidebarUserSub.textContent = `${user.preferredCurrency || 'INR'} · Signed in`;
      el.settingsAccountEmail.textContent = `${user.fullName} (${user.email})`;
      el.settingsAuthBtn.textContent = 'Sign Out';
    } else {
      el.greetingText.textContent = `${greetingPrefix} — sign in to sync your trips and saved places.`;
      el.topSignInBtn.classList.remove('hidden');
      el.topProfileContainer.classList.add('hidden');
      el.sidebarAvatarInitial.textContent = 'G';
      el.sidebarUserName.textContent = 'Guest Explorer';
      el.sidebarUserSub.textContent = 'Sign in to sync';
      el.settingsAccountEmail.textContent = 'Not signed in';
      el.settingsAuthBtn.textContent = 'Sign In';
    }
  }

  async function checkBackendHealth() {
    try {
      const res = await window.ApiService.health();
      el.settingsApiStatus.textContent = `${res.status || 'UP'} · ${res.application || 'AI Travel Plan'}`;
    } catch (err) {
      el.settingsApiStatus.textContent = `Offline (${err.message})`;
    }
  }

  async function loadDestinations() {
    try {
      const list = await window.ApiService.destinations.list();
      state.destinations = Array.isArray(list) ? list : [];
      state.exploreDestinations = [...state.destinations];
    } catch (err) {
      state.destinations = [];
      state.exploreDestinations = [];
      showToast(err.message || 'Could not load destinations from backend.', 'error');
    }
  }

  async function loadUserScopedData() {
    if (!window.AuthController.isAuthenticated()) {
      state.trips = [];
      state.savedDestinations = [];
      return;
    }
    try {
      const [trips, saved] = await Promise.all([
        window.ApiService.trips.list(),
        window.ApiService.saved.list()
      ]);
      state.trips = Array.isArray(trips) ? trips : [];
      state.savedDestinations = Array.isArray(saved) ? saved : [];
    } catch (err) {
      showToast(err.message || 'Failed to load your trips.', 'error');
    }
  }

  function navigateTo(route) {
    state.activeNav = route;
    document.querySelectorAll('.sidebar-nav-item').forEach((item) => {
      item.classList.toggle('is-active', item.getAttribute('data-nav') === route);
    });
    el.pageTitle.textContent = PAGE_TITLES[route] || 'Dashboard';

    ['dashboard', 'planner', 'explore', 'trips', 'budget', 'saved', 'settings'].forEach((id) => {
      const view = document.getElementById(`view-${id}`);
      if (view) view.classList.toggle('hidden', id !== route);
    });

    if (route === 'explore') renderExplore();
    if (route === 'trips') renderMyTrips();
    if (route === 'budget') renderBudgetSelector();
    if (route === 'saved') renderSavedPlaces();
    lucide.createIcons();
  }

  async function handleQuickTripSubmit(e) {
    e.preventDefault();
    el.quickFormError.classList.add('hidden');

    if (!window.AuthController.isAuthenticated()) {
      showToast('Please sign in to create and save trips.', 'info');
      window.AuthController.openModal('login');
      return;
    }

    const destination = el.qtDestination.value.trim();
    const startDate = el.qtStartDate.value;
    const durationDays = Number(el.qtDuration.value);
    const travelers = Number(el.qtTravelers.value);
    const budgetInr = Number(el.qtBudget.value);

    if (!destination) return showError(el.quickFormError, 'Please enter a destination.');
    if (!startDate) return showError(el.quickFormError, 'Please choose a start date.');
    if (!Number.isFinite(durationDays) || durationDays < 1 || durationDays > 60) {
      return showError(el.quickFormError, 'Duration must be between 1 and 60 days.');
    }
    if (!Number.isFinite(travelers) || travelers < 1 || travelers > 20) {
      return showError(el.quickFormError, 'Travelers must be between 1 and 20.');
    }
    if (!Number.isFinite(budgetInr) || budgetInr < 1000) {
      return showError(el.quickFormError, 'Budget must be at least ₹1,000.');
    }

    el.quickSubmitBtn.disabled = true;
    try {
      await window.ApiService.trips.create({
        destination,
        startDate,
        durationDays,
        travelers,
        budgetInr,
        currency: 'INR'
      });
      await loadUserScopedData();
      renderStats();
      renderTrips();
      el.quickTripForm.reset();
      el.qtDuration.value = '5';
      el.qtTravelers.value = '2';
      setDefaultDates();
      showToast(`Trip to ${destination} saved to MySQL.`, 'success');
    } catch (err) {
      showError(el.quickFormError, err.message || 'Could not create trip.');
    } finally {
      el.quickSubmitBtn.disabled = false;
    }
  }

  async function handleAiPlannerSubmit(e) {
    e.preventDefault();
    el.aiPlannerError.classList.add('hidden');

    if (!window.AuthController.isAuthenticated()) {
      showToast('Please sign in to generate AI itineraries.', 'info');
      window.AuthController.openModal('login');
      return;
    }

    const destination = el.aiDestination.value.trim();
    const startingLocation = el.aiOrigin.value.trim();
    const startDate = el.aiStartDate.value;
    const duration = Number(el.aiDuration.value);
    const travelers = Number(el.aiTravelers.value);
    const budget = Number(el.aiBudget.value);
    const travelPace = el.aiPace.value;
    const interests = el.aiInterests.value.split(',').map((s) => s.trim()).filter(Boolean);
    const additionalPreferences = el.aiNotes.value.trim();

    if (!destination) return showError(el.aiPlannerError, 'Destination is required.');
    if (!startDate) return showError(el.aiPlannerError, 'Departure date is required.');
    if (!Number.isFinite(duration) || duration < 1 || duration > 30) {
      return showError(el.aiPlannerError, 'Duration must be between 1 and 30 days.');
    }

    const payload = {
      destination,
      startingLocation,
      startDate,
      duration,
      travelers,
      budget,
      currency: 'INR',
      travelPace,
      interests,
      additionalPreferences
    };

    el.aiGenerateBtn.disabled = true;
    el.aiGenerateBtn.innerHTML = '<span>Generating with Gemini...</span>';
    el.aiResultContainer.classList.add('hidden');

    try {
      const plan = await window.ApiService.ai.generateItinerary(payload);
      state.lastGeneratedPlan = plan;
      state.lastPlannerPayload = payload;
      el.aiResultContainer.innerHTML = window.AppComponents.renderGeneratedItinerary(plan);
      el.aiResultContainer.classList.remove('hidden');
      lucide.createIcons();

      const saveBtn = document.getElementById('saveAiTripBtn');
      if (saveBtn) saveBtn.addEventListener('click', saveGeneratedPlanAsTrip);
      showToast('AI itinerary generated!', 'success');
    } catch (err) {
      showError(el.aiPlannerError, err.message || 'AI itinerary generation failed.');
    } finally {
      el.aiGenerateBtn.disabled = false;
      el.aiGenerateBtn.innerHTML = '<i data-lucide="sparkles" class="w-4 h-4"></i><span>Generate AI Itinerary</span>';
      lucide.createIcons();
    }
  }

  async function saveGeneratedPlanAsTrip() {
    const plan = state.lastGeneratedPlan;
    const req = state.lastPlannerPayload;
    if (!plan || !req) return;

    const saveBtn = document.getElementById('saveAiTripBtn');
    if (saveBtn) saveBtn.disabled = true;

    try {
      await window.ApiService.trips.create({
        title: plan.tripTitle || `${req.destination} AI Itinerary`,
        destination: plan.destination || req.destination,
        startingLocation: req.startingLocation,
        startDate: req.startDate,
        durationDays: plan.duration || req.duration,
        travelers: req.travelers,
        budgetInr: plan.estimatedBudget || req.budget,
        currency: plan.currency || 'INR',
        travelPace: req.travelPace,
        interests: req.interests,
        overview: plan.overview,
        travelTips: plan.travelTips,
        budgetBreakdown: plan.budgetBreakdown,
        days: (plan.days || []).map((d) => ({
          dayNumber: d.day,
          theme: d.theme,
          items: (d.activities || []).map((a) => ({
            timeBlock: a.time,
            title: a.activity,
            description: a.description,
            location: a.location,
            estimatedCost: a.estimatedCost || 0
          }))
        }))
      });
      await loadUserScopedData();
      renderStats();
      renderTrips();
      showToast('AI itinerary saved to My Trips!', 'success');
    } catch (err) {
      showToast(err.message || 'Could not save itinerary.', 'error');
    } finally {
      if (saveBtn) saveBtn.disabled = false;
    }
  }

  async function toggleFavourite(destId) {
    if (!window.AuthController.isAuthenticated()) {
      showToast('Sign in to save favourite destinations.', 'info');
      window.AuthController.openModal('login');
      return;
    }
    const dest = state.destinations.find((d) => String(d.id) === String(destId));
    if (!dest) return;

    try {
      if (dest.saved) {
        await window.ApiService.saved.remove(dest.id);
        showToast(`${dest.name} removed from saved places.`, 'info');
      } else {
        await window.ApiService.saved.save(dest.id);
        showToast(`${dest.name} saved to your places.`, 'success');
      }
      await Promise.all([loadDestinations(), loadUserScopedData()]);
      renderAll();
    } catch (err) {
      showToast(err.message || 'Could not update saved places.', 'error');
    }
  }

  async function handleExploreFilter() {
    try {
      const results = await window.ApiService.destinations.search({
        keyword: el.exploreKeyword.value.trim(),
        category: el.exploreCategory.value,
        maxBudget: el.exploreMaxBudget.value ? Number(el.exploreMaxBudget.value) : null
      });
      state.exploreDestinations = Array.isArray(results) ? results : [];
      renderExplore();
    } catch (err) {
      showToast(err.message || 'Failed to filter destinations.', 'error');
    }
  }

  async function handleDeleteTrip(tripId) {
    try {
      await window.ApiService.trips.remove(tripId);
      await loadUserScopedData();
      el.tripItineraryDrawer.classList.add('hidden');
      renderAll();
      showToast('Trip deleted.', 'info');
    } catch (err) {
      showToast(err.message || 'Could not delete trip.', 'error');
    }
  }

  async function openTripItinerary(tripId) {
    const trip = state.trips.find((t) => String(t.id) === String(tripId));
    if (!trip) return;
    try {
      const days = await window.ApiService.itinerary.getByTrip(tripId);
      const htmlDays = (days && days.length > 0)
        ? days.map((d) => `
            <div class="p-4 rounded-xl bg-cream border border-sand space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-accent">Day ${d.dayNumber} · ${window.AppComponents.escapeHtml(d.theme || '')}</p>
              ${(d.items || []).map((item) => `
                <div class="p-3 rounded-lg bg-white border border-sand flex items-center justify-between gap-3">
                  <div>
                    <span class="text-[11px] font-semibold text-muted">${window.AppComponents.escapeHtml(item.timeBlock)}</span>
                    <p class="text-sm font-bold text-ink">${window.AppComponents.escapeHtml(item.title)}</p>
                    <p class="text-xs text-muted">${window.AppComponents.escapeHtml(item.description || '')}</p>
                  </div>
                  <button type="button" class="text-xs text-red-700 hover:underline shrink-0" data-del-item="${item.id}" data-trip-id="${tripId}">Remove</button>
                </div>
              `).join('')}
            </div>
          `).join('')
        : '<p class="text-sm text-muted">No day-wise itinerary items recorded for this trip yet. Generate one in AI Trip Planner!</p>';

      el.tripItineraryDrawer.innerHTML = `
        <div class="flex items-center justify-between border-b border-sand pb-3">
          <div>
            <h3 class="text-lg font-bold text-ink">${window.AppComponents.escapeHtml(trip.title || trip.destination)}</h3>
            <p class="text-xs text-muted">${window.AppComponents.formatDateRange(trip.startDate, trip.durationDays)}</p>
          </div>
          <button id="closeItineraryDrawerBtn" type="button" class="btn-secondary px-3 py-1.5 text-xs">Close</button>
        </div>
        <div class="space-y-3">${htmlDays}</div>
      `;
      el.tripItineraryDrawer.classList.remove('hidden');
      document.getElementById('closeItineraryDrawerBtn').addEventListener('click', () => {
        el.tripItineraryDrawer.classList.add('hidden');
      });
      el.tripItineraryDrawer.querySelectorAll('[data-del-item]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          await window.ApiService.itinerary.deleteItem(btn.getAttribute('data-del-item'));
          showToast('Activity removed.', 'info');
          openTripItinerary(btn.getAttribute('data-trip-id'));
        });
      });
    } catch (err) {
      showToast(err.message || 'Could not load itinerary.', 'error');
    }
  }

  function renderBudgetSelector() {
    if (!window.AuthController.isAuthenticated() || state.trips.length === 0) {
      el.budgetTripSelect.innerHTML = '<option value="">No trips available</option>';
      el.budgetDetailsContainer.innerHTML = '<div class="luxury-card p-8 text-center text-sm text-muted">Sign in and create a trip to manage its budget breakdown.</div>';
      return;
    }
    el.budgetTripSelect.innerHTML = state.trips
      .map((t) => `<option value="${t.id}">${window.AppComponents.escapeHtml(t.title || t.destination)}</option>`)
      .join('');
    loadBudgetForTrip(state.trips[0].id);
  }

  async function loadBudgetForTrip(tripId) {
    if (!tripId) return;
    try {
      const summary = await window.ApiService.budget.getByTrip(tripId);
      const rows = (summary.items || []).map((item) => `
        <tr class="border-t border-sand" data-budget-cat="${window.AppComponents.escapeHtml(item.category)}">
          <td class="py-3 text-sm font-semibold text-ink">${window.AppComponents.escapeHtml(item.category)}</td>
          <td class="py-3 pr-3"><input type="number" min="0" class="input-luxury py-1.5" data-field="estimated" value="${item.estimatedAmount}" /></td>
          <td class="py-3"><input type="number" min="0" class="input-luxury py-1.5" data-field="actual" value="${item.actualAmount}" /></td>
        </tr>
      `).join('');

      el.budgetDetailsContainer.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="luxury-card p-4"><span class="text-xs text-muted">Planned Budget</span><p class="text-xl font-bold text-ink mt-1">${window.AppComponents.formatInr(summary.plannedBudget)}</p></div>
          <div class="luxury-card p-4"><span class="text-xs text-muted">Total Estimated</span><p class="text-xl font-bold text-ink mt-1">${window.AppComponents.formatInr(summary.totalEstimated)}</p></div>
          <div class="luxury-card p-4"><span class="text-xs text-muted">Actual Spent</span><p class="text-xl font-bold text-ink mt-1">${window.AppComponents.formatInr(summary.totalActual)}</p></div>
          <div class="luxury-card p-4"><span class="text-xs text-muted">Remaining</span><p class="text-xl font-bold text-ink mt-1">${window.AppComponents.formatInr(summary.remainingBudget)}</p></div>
        </div>
        <div class="luxury-card p-6 space-y-4">
          <table class="w-full text-left">
            <thead>
              <tr class="text-xs uppercase tracking-wider text-muted">
                <th class="pb-2">Category</th>
                <th class="pb-2">Estimated (INR)</th>
                <th class="pb-2">Actual Spent (INR)</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="flex justify-end">
            <button id="saveBudgetBtn" type="button" class="btn-primary px-5 py-2.5 text-sm font-semibold">Save Budget Changes</button>
          </div>
        </div>
      `;

      document.getElementById('saveBudgetBtn').addEventListener('click', async () => {
        const items = Array.from(el.budgetDetailsContainer.querySelectorAll('[data-budget-cat]')).map((tr) => ({
          category: tr.getAttribute('data-budget-cat'),
          description: `Updated ${tr.getAttribute('data-budget-cat').toLowerCase()}`,
          estimatedAmount: Number(tr.querySelector('[data-field="estimated"]').value || 0),
          actualAmount: Number(tr.querySelector('[data-field="actual"]').value || 0)
        }));
        await window.ApiService.budget.updateByTrip(tripId, { items });
        showToast('Budget updated.', 'success');
        loadBudgetForTrip(tripId);
      });
    } catch (err) {
      showToast(err.message || 'Could not load budget.', 'error');
    }
  }

  function openDestinationModal(destId) {
    const dest = state.destinations.find((d) => String(d.id) === String(destId));
    if (!dest) return;
    state.activeModalDestId = dest.id;
    el.modalDestImg.src = dest.image;
    el.modalDestImg.alt = `${dest.name}, ${dest.country}`;
    el.modalDestCountry.textContent = dest.country;
    el.modalDestTitle.textContent = dest.name;
    el.modalDestRating.innerHTML = dest.verified && dest.rating
      ? `<i data-lucide="star" class="w-3.5 h-3.5 text-accent fill-accent"></i><span>${Number(dest.rating).toFixed(1)} · Verified</span>`
      : `<span>Editorial Pick</span>`;
    el.modalDestDesc.textContent = dest.description;
    el.modalDestBudget.textContent = window.AppComponents.formatInr(dest.startingBudgetInr);
    el.modalDestTags.innerHTML = (dest.tags || [])
      .map((t) => `<span class="px-3 py-1 rounded-full text-xs font-medium bg-cream border border-sand text-ink">${window.AppComponents.escapeHtml(t)}</span>`)
      .join('');
    el.destinationModal.classList.remove('hidden');
    el.destinationModal.classList.add('flex');
    lucide.createIcons();
  }

  function closeDestinationModal() {
    el.destinationModal.classList.add('hidden');
    el.destinationModal.classList.remove('flex');
    state.activeModalDestId = null;
  }

  function openTripModal(tripId) {
    const trip = state.trips.find((t) => String(t.id) === String(tripId));
    if (!trip) return;
    state.activeModalTripId = trip.id;
    el.modalTripImg.src = trip.image;
    el.modalTripImg.alt = trip.destination;
    el.modalTripTitle.textContent = trip.title || trip.destination;
    el.modalTripStatus.textContent = trip.status;
    el.modalTripStatus.className = `text-xs font-semibold px-3 py-1 rounded-full ${window.AppComponents.getStatusBadgeClass(trip.status)}`;
    el.modalTripDates.textContent = window.AppComponents.formatDateRange(trip.startDate, trip.durationDays);
    el.modalTripTravelers.textContent = `${trip.travelers} ${trip.travelers === 1 ? 'Traveler' : 'Travelers'}`;
    el.modalTripDuration.textContent = `${trip.durationDays} ${trip.durationDays === 1 ? 'Day' : 'Days'}`;
    el.modalTripBudget.textContent = window.AppComponents.formatInr(trip.budgetInr);
    el.tripModal.classList.remove('hidden');
    el.tripModal.classList.add('flex');
    lucide.createIcons();
  }

  function closeTripModal() {
    el.tripModal.classList.add('hidden');
    el.tripModal.classList.remove('flex');
    state.activeModalTripId = null;
  }

  function openSidebar() {
    el.sidebar.classList.add('is-open');
    el.sidebarBackdrop.classList.remove('hidden');
  }

  function closeSidebar() {
    el.sidebar.classList.remove('is-open');
    el.sidebarBackdrop.classList.add('hidden');
  }

  function closeDropdowns() {
    el.notificationDropdown.classList.add('hidden');
    el.notificationBtn.setAttribute('aria-expanded', 'false');
    el.profileDropdown.classList.add('hidden');
    el.profileDropdownBtn.setAttribute('aria-expanded', 'false');
  }

  function renderAll() {
    renderStats();
    renderDestinations();
    renderTrips();
    renderExplore();
    renderMyTrips();
    renderSavedPlaces();
    renderNotifications();
    lucide.createIcons();
  }

  function renderStats() {
    const totalTrips = state.trips.length;
    const savedCount = state.destinations.filter((d) => d.saved).length;
    const totalBudget = state.trips.reduce((sum, t) => sum + (Number(t.budgetInr) || 0), 0);
    el.statTotalTrips.textContent = String(totalTrips);
    el.statSavedCount.textContent = String(savedCount);
    el.sidebarSavedBadge.textContent = String(savedCount);
    el.statPlannedBudget.textContent = window.AppComponents.formatInr(totalBudget);
  }

  function renderDestinations() {
    const q = state.searchQuery;
    const filtered = state.destinations.filter((d) => {
      if (!q) return d.popular;
      return d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.category.toLowerCase().includes(q);
    });
    if (filtered.length === 0) {
      el.destinationsGrid.innerHTML = '';
      el.destinationsEmptyState.classList.remove('hidden');
    } else {
      el.destinationsEmptyState.classList.add('hidden');
      el.destinationsGrid.innerHTML = filtered.map((d) => window.AppComponents.renderDestinationCard(d)).join('');
    }
    lucide.createIcons();
  }

  function renderTrips() {
    const q = state.searchQuery;
    const filtered = state.trips.filter((t) => {
      if (!q) return true;
      return (t.destination || '').toLowerCase().includes(q) || (t.title || '').toLowerCase().includes(q);
    });
    if (filtered.length === 0) {
      el.upcomingTripsGrid.innerHTML = '';
      el.tripsEmptyState.classList.remove('hidden');
    } else {
      el.tripsEmptyState.classList.add('hidden');
      el.upcomingTripsGrid.innerHTML = filtered.map((t) => window.AppComponents.renderTripCard(t, false)).join('');
    }
    lucide.createIcons();
  }

  function renderExplore() {
    el.exploreGrid.innerHTML = state.exploreDestinations.map((d) => window.AppComponents.renderDestinationCard(d)).join('');
    lucide.createIcons();
  }

  function renderMyTrips() {
    if (state.trips.length === 0) {
      el.myTripsList.innerHTML = '';
      el.myTripsEmpty.classList.remove('hidden');
    } else {
      el.myTripsEmpty.classList.add('hidden');
      el.myTripsList.innerHTML = state.trips.map((t) => window.AppComponents.renderTripCard(t, true)).join('');
    }
    lucide.createIcons();
  }

  function renderSavedPlaces() {
    const saved = state.destinations.filter((d) => d.saved);
    if (saved.length === 0) {
      el.savedPlacesGrid.innerHTML = '';
      el.savedPlacesEmpty.classList.remove('hidden');
    } else {
      el.savedPlacesEmpty.classList.add('hidden');
      el.savedPlacesGrid.innerHTML = saved.map((d) => window.AppComponents.renderDestinationCard(d)).join('');
    }
    lucide.createIcons();
  }

  function renderNotifications() {
    const hasUnread = state.notifications.some((n) => n.unread);
    el.notificationDot.classList.toggle('hidden', !hasUnread);
    el.notificationList.innerHTML = state.notifications.map((n) => window.AppComponents.renderNotificationItem(n)).join('');
  }

  function showError(targetEl, msg) {
    targetEl.textContent = msg;
    targetEl.classList.remove('hidden');
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const accentBorder = type === 'success'
      ? 'border-l-4 border-l-emerald-700'
      : type === 'error'
        ? 'border-l-4 border-l-red-700'
        : 'border-l-4 border-l-accent';
    toast.className = `toast-item pointer-events-auto bg-white border border-sand ${accentBorder} rounded-xl px-4 py-3 shadow-lg flex items-center justify-between gap-3`;
    toast.innerHTML = `
      <span class="text-xs sm:text-sm font-medium text-ink">${window.AppComponents.escapeHtml(message)}</span>
      <button type="button" class="text-muted hover:text-ink text-xs font-semibold" aria-label="Dismiss">&times;</button>
    `;
    toast.querySelector('button').addEventListener('click', () => toast.remove());
    el.toastContainer.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3800);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
