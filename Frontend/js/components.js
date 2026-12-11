/* ==========================================================================
   AI Travel Plan — Reusable UI Components & Formatting Helpers
   ========================================================================== */

window.AppComponents = {
  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  formatInr(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(amount) || 0);
  },

  formatDateRange(startDateStr, durationDays) {
    if (!startDateStr) return 'Dates TBD';
    const start = new Date(startDateStr + 'T00:00:00');
    if (Number.isNaN(start.getTime())) return startDateStr;
    const end = new Date(start);
    end.setDate(end.getDate() + Math.max(1, Number(durationDays) || 1) - 1);

    const opts = { month: 'short', day: 'numeric' };
    const startFmt = start.toLocaleDateString('en-US', opts);
    const endFmt = end.toLocaleDateString('en-US', { ...opts, year: 'numeric' });
    return `${startFmt} – ${endFmt}`;
  },

  getStatusBadgeClass(status) {
    const normalized = String(status || '').toLowerCase();
    if (normalized === 'confirmed' || normalized === 'upcoming' || normalized === 'completed') {
      return 'badge-confirmed';
    }
    if (normalized === 'planning' || normalized === 'ongoing') {
      return 'badge-planning';
    }
    return 'badge-draft';
  },

  renderDestinationCard(dest) {
    const name = this.escapeHtml(dest.name);
    const country = this.escapeHtml(dest.country);
    const budget = this.formatInr(dest.startingBudgetInr);
    const isSaved = Boolean(dest.saved);
    const id = this.escapeHtml(dest.id);

    const ratingBadge = dest.verified && dest.rating
      ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-ink shadow-xs">
           <i data-lucide="star" class="w-3.5 h-3.5 text-accent fill-accent"></i>
           <span>${Number(dest.rating).toFixed(1)}</span>
           <span class="text-muted font-normal">· Verified</span>
         </span>`
      : `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 text-muted shadow-xs">
           <span>Editorial Pick</span>
         </span>`;

    return `
      <article class="luxury-card luxury-card-hover destination-card overflow-hidden flex flex-col">
        <div class="relative h-48 overflow-hidden bg-sidebar">
          <img
            src="${this.escapeHtml(dest.image)}"
            alt="${name}, ${country}"
            class="destination-img w-full h-full object-cover"
            loading="lazy"
          />
          <div class="absolute top-3 left-3">${ratingBadge}</div>
          <button
            type="button"
            class="fav-btn ${isSaved ? 'is-saved' : ''} absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow-xs transition-colors"
            data-action="toggle-fav"
            data-id="${id}"
            aria-label="${isSaved ? 'Remove from saved places' : 'Save destination'}"
            aria-pressed="${isSaved}"
          >
            <i data-lucide="heart" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-accent">${country}</p>
            <h4 class="text-lg font-bold text-ink mt-0.5">${name}</h4>
            <p class="text-sm text-muted mt-1.5 line-clamp-2">${this.escapeHtml(dest.description)}</p>
          </div>

          <div class="pt-3.5 border-t border-sand flex items-center justify-between gap-3">
            <div>
              <span class="block text-[11px] uppercase tracking-wide text-muted">Est. starting</span>
              <span class="text-base font-bold text-ink">${budget}</span>
            </div>
            <button
              type="button"
              class="btn-secondary px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
              data-action="view-dest"
              data-id="${id}"
            >
              <span>View Details</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  },

  renderTripCard(trip, showManagementActions = false) {
    const dest = this.escapeHtml(trip.destination);
    const title = this.escapeHtml(trip.title || trip.destination);
    const dateRange = this.formatDateRange(trip.startDate, trip.durationDays);
    const badgeClass = this.getStatusBadgeClass(trip.status);
    const budget = this.formatInr(trip.budgetInr);
    const id = this.escapeHtml(trip.id);

    const actions = showManagementActions
      ? `<div class="flex items-center gap-2">
           <button type="button" class="text-xs font-semibold text-ink hover:text-accent" data-action="open-itinerary" data-id="${id}">Itinerary</button>
           <button type="button" class="text-xs font-semibold text-red-700 hover:underline" data-action="delete-trip" data-id="${id}">Delete</button>
         </div>`
      : `<button type="button" class="text-xs font-semibold text-accent hover:underline shrink-0" data-action="view-trip" data-id="${id}">Preview</button>`;

    return `
      <article class="luxury-card luxury-card-hover overflow-hidden flex flex-col">
        <div class="relative h-40 overflow-hidden bg-sidebar">
          <img
            src="${this.escapeHtml(trip.image)}"
            alt="${dest}"
            class="w-full h-full object-cover"
            loading="lazy"
          />
          <span class="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${badgeClass} shadow-xs">
            ${this.escapeHtml(trip.status)}
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <h4 class="text-base font-bold text-ink">${title}</h4>
            <p class="text-xs text-muted mt-0.5">${dest}</p>
            <div class="flex items-center gap-2 text-xs text-muted mt-2">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-accent"></i>
              <span>${this.escapeHtml(dateRange)}</span>
            </div>
          </div>

          <div class="pt-3.5 border-t border-sand flex items-center justify-between gap-2 text-xs">
            <div class="text-muted">
              <span class="font-semibold text-ink">${trip.durationDays}d</span> · ${trip.travelers} ${trip.travelers === 1 ? 'traveler' : 'travelers'} · Est. <span class="font-semibold text-ink">${budget}</span>
            </div>
            ${actions}
          </div>
        </div>
      </article>
    `;
  },

  renderGeneratedItinerary(plan) {
    const daysHtml = (plan.days || []).map((day) => {
      const itemsHtml = (day.activities || []).map((act) => `
        <div class="p-3.5 rounded-xl bg-cream border border-sand flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-accent">${this.escapeHtml(act.time || 'Activity')}</span>
            <p class="text-sm font-bold text-ink mt-0.5">${this.escapeHtml(act.activity)}</p>
            <p class="text-xs text-muted mt-0.5">${this.escapeHtml(act.description || '')}</p>
            ${act.location ? `<p class="text-[11px] text-muted mt-1">Location: ${this.escapeHtml(act.location)}</p>` : ''}
          </div>
          <span class="text-xs font-semibold text-ink shrink-0">Est. ${this.formatInr(act.estimatedCost || 0)}</span>
        </div>
      `).join('');

      return `
        <div class="luxury-card p-5 space-y-3">
          <div class="flex items-center justify-between gap-2 border-b border-sand pb-3">
            <div>
              <span class="text-xs font-semibold uppercase tracking-wider text-accent">Day ${day.day}</span>
              <h4 class="text-base font-bold text-ink">${this.escapeHtml(day.theme || 'Curated Exploration')}</h4>
            </div>
            ${day.date ? `<span class="text-xs text-muted">${this.escapeHtml(day.date)}</span>` : ''}
          </div>
          <div class="space-y-2.5">${itemsHtml}</div>
        </div>
      `;
    }).join('');

    const breakdown = plan.budgetBreakdown || {};
    const breakdownHtml = Object.entries(breakdown).map(([cat, val]) => `
      <div class="p-3 rounded-xl bg-cream border border-sand">
        <span class="block text-[11px] uppercase tracking-wide text-muted">${this.escapeHtml(cat)}</span>
        <span class="text-sm font-bold text-ink">${this.formatInr(val)}</span>
      </div>
    `).join('');

    const tipsHtml = (plan.travelTips || []).map((tip) => `<li>${this.escapeHtml(tip)}</li>`).join('');

    return `
      <div class="luxury-card p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-accent">AI-Generated Suggestion</span>
            <h3 class="text-2xl font-bold text-ink mt-0.5">${this.escapeHtml(plan.tripTitle || plan.destination)}</h3>
            <p class="text-sm text-muted mt-1">${this.escapeHtml(plan.overview || '')}</p>
          </div>
          <button id="saveAiTripBtn" type="button" class="btn-primary px-5 py-2.5 text-sm font-semibold shrink-0 inline-flex items-center gap-2">
            <i data-lucide="bookmark-plus" class="w-4 h-4"></i>
            <span>Save Trip to My Trips</span>
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">${breakdownHtml}</div>
        ${plan.disclaimer ? `<p class="text-xs text-muted italic">${this.escapeHtml(plan.disclaimer)}</p>` : ''}
      </div>

      <div class="space-y-4">${daysHtml}</div>

      ${tipsHtml ? `
        <div class="luxury-card p-5">
          <h4 class="text-sm font-bold text-ink mb-2">Travel Tips</h4>
          <ul class="list-disc pl-5 text-xs sm:text-sm text-muted space-y-1">${tipsHtml}</ul>
        </div>
      ` : ''}
    `;
  },

  renderNotificationItem(item) {
    return `
      <li class="py-2.5 flex items-start gap-2.5">
        <span class="mt-1.5 w-2 h-2 rounded-full shrink-0 ${item.unread ? 'bg-accent' : 'bg-sand'}"></span>
        <div class="min-w-0 flex-1">
          <p class="text-xs font-semibold text-ink">${this.escapeHtml(item.title)}</p>
          <p class="text-xs text-muted mt-0.5 leading-snug">${this.escapeHtml(item.detail)}</p>
          <span class="text-[11px] text-muted/80 mt-1 block">${this.escapeHtml(item.time)}</span>
        </div>
      </li>
    `;
  }
};
