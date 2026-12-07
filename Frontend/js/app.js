/* ==========================================================================
   AI Travel Plan — Main Application Controller (Stage 1)
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    SAVED_IDS: 'ai_travel_plan_saved_dest_ids',
    TRIPS: 'ai_travel_plan_trips'
  };

  const state = {
    activeNav: 'dashboard',
    searchQuery: '',
    destinations: [],
    trips: [],
    notifications: [...window.AppData.notifications],
    activeModalDestId: null
  };

  // DOM References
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
    profileDropdownBtn: document.getElementById('profileDropdownBtn'),
    profileDropdown: document.getElementById('profileDropdown'),
    viewDashboard: document.getElementById('view-dashboard'),
    viewPlaceholder: document.getElementById('view-stage-placeholder'),
    placeholderIcon: document.getElementById('placeholderIcon'),
    placeholderStageBadge: document.getElementById('placeholderStageBadge'),
    placeholderTitle: document.getElementById('placeholderTitle'),
    placeholderDesc: document.getElementById('placeholderDesc'),
    backToDashboardBtn: document.getElementById('backToDashboardBtn'),
    heroStartPlanningBtn: document.getElementById('heroStartPlanningBtn'),
    quickPlannerSection: document.getElementById('quickPlannerSection'),
    quickTripForm: document.getElementById('quickTripForm'),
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
    sidebarSavedBadge: document.getElementById('sidebarSavedBadge'),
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
    toastContainer: document.getElementById('toastContainer')
  };

  function init() {
    loadInitialState();
    setContextualGreeting();
    setDefaultQuickFormDate();
    bindEvents();
    renderAll();
  }

  function loadInitialState() {
    let savedIds = null;
    try {
      const rawSaved = localStorage.getItem(STORAGE_KEYS.SAVED_IDS);
      if (rawSaved) savedIds = JSON.parse(rawSaved);
    } catch (_) {
      savedIds = null;
    }

    state.destinations = window.AppData.destinations.map((d) => ({
      ...d,
      saved: Array.isArray(savedIds) ? savedIds.includes(d.id) : d.saved
    }));

    let storedTrips = null;
    try {
      const rawTrips = localStorage.getItem(STORAGE_KEYS.TRIPS);
      if (rawTrips) storedTrips = JSON.parse(rawTrips);
    } catch (_) {
      storedTrips = null;
    }

    state.trips = Array.isArray(storedTrips) && storedTrips.length > 0
      ? storedTrips
      : [...window.AppData.trips];
  }

  function persistSavedIds() {
    try {
      const savedIds = state.destinations.filter((d) => d.saved).map((d) => d.id);
      localStorage.setItem(STORAGE_KEYS.SAVED_IDS, JSON.stringify(savedIds));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function persistTrips() {
    try {
      localStorage.setItem(STORAGE_KEYS.TRIPS, JSON.stringify(state.trips));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function setContextualGreeting() {
    const hour = new Date().getHours();
    let prefix = 'Good evening';
    if (hour < 12) prefix = 'Good morning';
    else if (hour < 17) prefix = 'Good afternoon';

    el.greetingText.textContent = `${prefix}, Ananya — ready for your next escape?`;
  }

  function setDefaultQuickFormDate() {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    el.qtStartDate.value = `${yyyy}-${mm}-${dd}`;
    el.qtStartDate.min = new Date().toISOString().split('T')[0];
  }

  function bindEvents() {
    // Sidebar Mobile Drawer
    el.openSidebarBtn.addEventListener('click', openSidebar);
    el.closeSidebarBtn.addEventListener('click', closeSidebar);
    el.sidebarBackdrop.addEventListener('click', closeSidebar);

    // Navigation Links
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav');
        navigateTo(target);
        closeSidebar();
        closeDropdowns();
      });
    });

    el.backToDashboardBtn.addEventListener('click', () => navigateTo('dashboard'));

    // Hero Start Planning
    el.heroStartPlanningBtn.addEventListener('click', () => {
      el.quickPlannerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => el.qtDestination.focus(), 350);
    });

    // Global & Mobile Search
    el.globalSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      el.mobileSearchInput.value = e.target.value;
      renderDestinations();
      renderTrips();
    });

    el.mobileSearchBtn.addEventListener('click', () => {
      el.mobileSearchContainer.classList.toggle('hidden');
      if (!el.mobileSearchContainer.classList.contains('hidden')) {
        el.mobileSearchInput.focus();
      }
    });

    el.mobileSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      el.globalSearchInput.value = e.target.value;
      renderDestinations();
      renderTrips();
    });

    // Dropdowns (Notifications & Profile)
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

    // Quick Trip Planner Form
    el.quickTripForm.addEventListener('submit', handleQuickTripSubmit);

    // Delegated Destination Grid Actions
    el.destinationsGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-action="toggle-fav"]');
      if (favBtn) {
        toggleFavourite(favBtn.getAttribute('data-id'));
        return;
      }

      const viewBtn = e.target.closest('[data-action="view-dest"]');
      if (viewBtn) {
        openDestinationModal(viewBtn.getAttribute('data-id'));
      }
    });

    // Delegated Trip Grid Actions
    el.upcomingTripsGrid.addEventListener('click', (e) => {
      const viewTripBtn = e.target.closest('[data-action="view-trip"]');
      if (viewTripBtn) {
        openTripModal(viewTripBtn.getAttribute('data-id'));
      }
    });

    // Modal Controls
    el.closeDestModalBtn.addEventListener('click', closeDestinationModal);
    el.destinationModal.addEventListener('click', (e) => {
      if (e.target === el.destinationModal) closeDestinationModal();
    });

    el.modalPlanHereBtn.addEventListener('click', () => {
      const dest = state.destinations.find((d) => d.id === state.activeModalDestId);
      closeDestinationModal();
      if (dest) {
        el.qtDestination.value = `${dest.name}, ${dest.country}`;
        el.qtBudget.value = dest.startingBudgetInr;
        el.quickPlannerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.qtDestination.focus(), 350);
        showToast(`Pre-filled Quick Planner for ${dest.name}.`, 'info');
      }
    });

    el.closeTripModalBtn.addEventListener('click', closeTripModal);
    el.tripModal.addEventListener('click', (e) => {
      if (e.target === el.tripModal) closeTripModal();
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

  function navigateTo(route) {
    state.activeNav = route;

    document.querySelectorAll('.sidebar-nav-item').forEach((item) => {
      const isMatch = item.getAttribute('data-nav') === route;
      item.classList.toggle('is-active', isMatch);
    });

    if (route === 'dashboard') {
      el.pageTitle.textContent = 'Dashboard';
      el.viewDashboard.classList.remove('hidden');
      el.viewPlaceholder.classList.add('hidden');
    } else {
      const meta = window.AppData.stagePlaceholders[route];
      if (!meta) return;
      el.pageTitle.textContent = meta.title;
      el.placeholderStageBadge.textContent = `${meta.stage} · Scheduled`;
      el.placeholderTitle.textContent = meta.title;
      el.placeholderDesc.textContent = meta.description;
      el.placeholderIcon.setAttribute('data-lucide', meta.icon);
      el.viewDashboard.classList.add('hidden');
      el.viewPlaceholder.classList.remove('hidden');
      lucide.createIcons();
    }
  }

  function handleQuickTripSubmit(e) {
    e.preventDefault();
    el.quickFormError.classList.add('hidden');

    const destination = el.qtDestination.value.trim();
    const startDate = el.qtStartDate.value;
    const duration = Number(el.qtDuration.value);
    const travelers = Number(el.qtTravelers.value);
    const budget = Number(el.qtBudget.value);

    if (!destination) {
      return showQuickFormError('Please enter a destination.');
    }
    if (!startDate) {
      return showQuickFormError('Please choose a start date.');
    }
    if (!Number.isFinite(duration) || duration < 1 || duration > 60) {
      return showQuickFormError('Duration must be between 1 and 60 days.');
    }
    if (!Number.isFinite(travelers) || travelers < 1 || travelers > 20) {
      return showQuickFormError('Travelers must be between 1 and 20.');
    }
    if (!Number.isFinite(budget) || budget < 5000) {
      return showQuickFormError('Please enter an estimated budget of at least ₹5,000.');
    }

    const matchedDest = state.destinations.find((d) =>
      destination.toLowerCase().includes(d.name.toLowerCase())
    );

    const newTrip = {
      id: `trip-${Date.now()}`,
      destination,
      startDate,
      durationDays: duration,
      travelers,
      budgetInr: budget,
      status: 'Planning',
      image: matchedDest
        ? matchedDest.image
        : 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80'
    };

    state.trips.unshift(newTrip);
    persistTrips();
    renderStats();
    renderTrips();

    el.quickTripForm.reset();
    el.qtDuration.value = '5';
    el.qtTravelers.value = '2';
    setDefaultQuickFormDate();

    showToast(`Trip to ${destination} added to Upcoming Trips.`, 'success');
  }

  function showQuickFormError(message) {
    el.quickFormError.textContent = message;
    el.quickFormError.classList.remove('hidden');
  }

  function toggleFavourite(destId) {
    const dest = state.destinations.find((d) => d.id === destId);
    if (!dest) return;

    dest.saved = !dest.saved;
    persistSavedIds();
    renderStats();
    renderDestinations();

    showToast(
      dest.saved ? `${dest.name} saved to your places.` : `${dest.name} removed from saved places.`,
      'info'
    );
  }

  function openDestinationModal(destId) {
    const dest = state.destinations.find((d) => d.id === destId);
    if (!dest) return;

    state.activeModalDestId = dest.id;
    el.modalDestImg.src = dest.image;
    el.modalDestImg.alt = `${dest.name}, ${dest.country}`;
    el.modalDestCountry.textContent = dest.country;
    el.modalDestTitle.textContent = dest.name;
    el.modalDestRating.innerHTML = dest.verified
      ? `<i data-lucide="star" class="w-3.5 h-3.5 text-accent fill-accent"></i><span>${dest.rating.toFixed(1)} · Verified</span>`
      : `<span>Editorial Pick</span>`;
    el.modalDestDesc.textContent = dest.description;
    el.modalDestBudget.textContent = window.AppComponents.formatInr(dest.startingBudgetInr);
    el.modalDestTags.innerHTML = dest.tags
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
    const trip = state.trips.find((t) => t.id === tripId);
    if (!trip) return;

    el.modalTripImg.src = trip.image;
    el.modalTripImg.alt = trip.destination;
    el.modalTripTitle.textContent = trip.destination;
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
  }

  function renderAll() {
    renderStats();
    renderDestinations();
    renderTrips();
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
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      el.destinationsGrid.innerHTML = '';
      el.destinationsEmptyState.classList.remove('hidden');
    } else {
      el.destinationsEmptyState.classList.add('hidden');
      el.destinationsGrid.innerHTML = filtered
        .map((d) => window.AppComponents.renderDestinationCard(d))
        .join('');
    }
    lucide.createIcons();
  }

  function renderTrips() {
    const q = state.searchQuery;
    const filtered = state.trips.filter((t) => {
      if (!q) return true;
      return (
        t.destination.toLowerCase().includes(q) ||
        t.status.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      el.upcomingTripsGrid.innerHTML = '';
      el.tripsEmptyState.classList.remove('hidden');
    } else {
      el.tripsEmptyState.classList.add('hidden');
      el.upcomingTripsGrid.innerHTML = filtered
        .map((t) => window.AppComponents.renderTripCard(t))
        .join('');
    }
    lucide.createIcons();
  }

  function renderNotifications() {
    const hasUnread = state.notifications.some((n) => n.unread);
    el.notificationDot.classList.toggle('hidden', !hasUnread);
    el.notificationList.innerHTML = state.notifications
      .map((n) => window.AppComponents.renderNotificationItem(n))
      .join('');
  }

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const accentBorder = type === 'success' ? 'border-l-4 border-l-emerald-700' : 'border-l-4 border-l-accent';
    toast.className = `toast-item pointer-events-auto bg-white border border-sand ${accentBorder} rounded-xl px-4 py-3 shadow-lg flex items-center justify-between gap-3`;
    toast.innerHTML = `
      <span class="text-xs sm:text-sm font-medium text-ink">${window.AppComponents.escapeHtml(message)}</span>
      <button type="button" class="text-muted hover:text-ink text-xs font-semibold" aria-label="Dismiss">&times;</button>
    `;

    toast.querySelector('button').addEventListener('click', () => toast.remove());
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 3600);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
