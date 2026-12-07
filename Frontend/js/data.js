/* ==========================================================================
   AI Travel Plan — Sample Data & Stage Metadata (Stage 1)
   ========================================================================== */

window.AppData = {
  destinations: [
    {
      id: 'dest-kyoto',
      name: 'Kyoto',
      country: 'Japan',
      rating: 4.9,
      verified: true,
      startingBudgetInr: 135000,
      saved: true,
      category: 'Culture',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
      description: 'Timeless cedar temples, serene bamboo groves in Arashiyama, and refined kaiseki dining along the Kamo River.',
      tags: ['Culture', 'Historical', 'Relaxation']
    },
    {
      id: 'dest-amalfi',
      name: 'Amalfi Coast',
      country: 'Italy',
      rating: 4.8,
      verified: true,
      startingBudgetInr: 185000,
      saved: false,
      category: 'Relaxation',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80',
      description: 'Cliffside lemon groves, pastel coastal villages, and sunlit Mediterranean terraces from Positano to Ravello.',
      tags: ['Relaxation', 'Food', 'Nature']
    },
    {
      id: 'dest-udaipur',
      name: 'Udaipur',
      country: 'India',
      rating: 4.8,
      verified: true,
      startingBudgetInr: 42000,
      saved: true,
      category: 'Historical',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
      description: 'Lakeside marble palaces, heritage havelis, and tranquil sunset boat rides across Lake Pichola.',
      tags: ['Historical', 'Culture', 'Relaxation']
    },
    {
      id: 'dest-zermatt',
      name: 'Zermatt',
      country: 'Switzerland',
      rating: 4.9,
      verified: true,
      startingBudgetInr: 210000,
      saved: false,
      category: 'Nature',
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80',
      description: 'Car-free alpine village beneath the Matterhorn offering panoramic rail journeys and crisp mountain trails.',
      tags: ['Nature', 'Adventure', 'Relaxation']
    },
    {
      id: 'dest-marrakech',
      name: 'Marrakech',
      country: 'Morocco',
      rating: 4.7,
      verified: false,
      startingBudgetInr: 98000,
      saved: false,
      category: 'Culture',
      image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=900&q=80',
      description: 'Intricate courtyard riads, terracotta medinas, saffron-scented souks, and Atlas Mountain day excursions.',
      tags: ['Culture', 'Shopping', 'Food']
    },
    {
      id: 'dest-bali',
      name: 'Ubud, Bali',
      country: 'Indonesia',
      rating: 4.8,
      verified: true,
      startingBudgetInr: 72000,
      saved: false,
      category: 'Nature',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
      description: 'Emerald terraced rice paddies, holistic wellness retreats, and tranquil jungle villas.',
      tags: ['Nature', 'Relaxation', 'Food']
    }
  ],

  trips: [
    {
      id: 'trip-1',
      destination: 'Kyoto, Japan',
      startDate: '2027-03-18',
      durationDays: 7,
      travelers: 2,
      budgetInr: 180000,
      status: 'Confirmed',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'trip-2',
      destination: 'Udaipur, India',
      startDate: '2027-01-22',
      durationDays: 4,
      travelers: 2,
      budgetInr: 58000,
      status: 'Planning',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'trip-3',
      destination: 'Zermatt, Switzerland',
      startDate: '2027-06-10',
      durationDays: 6,
      travelers: 3,
      budgetInr: 265000,
      status: 'Draft',
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80'
    }
  ],

  notifications: [
    {
      id: 'notif-1',
      title: 'Kyoto cherry blossom window',
      detail: 'Your March 2027 dates align with early bloom season.',
      time: '2h ago',
      unread: true
    },
    {
      id: 'notif-2',
      title: 'Udaipur draft saved',
      detail: 'Estimated budget set to ₹58,000 for 2 travelers.',
      time: '1d ago',
      unread: true
    },
    {
      id: 'notif-3',
      title: 'Welcome to AI Travel Plan',
      detail: 'Explore curated destinations or create a quick trip.',
      time: '3d ago',
      unread: false
    }
  ],

  stagePlaceholders: {
    planner: {
      stage: 'Stage 2',
      title: 'AI Trip Planner',
      icon: 'sparkles',
      description: 'Full preference form with departure/return dates, currency selection, travel interests, pace, and AI itinerary generation will be built in Stage 2 & Stage 3.'
    },
    explore: {
      stage: 'Stage 4',
      title: 'Explore Destinations',
      icon: 'globe',
      description: 'Advanced destination discovery with country, budget, and travel category filters will be built in Stage 4.'
    },
    trips: {
      stage: 'Stage 6',
      title: 'My Trips',
      icon: 'luggage',
      description: 'Complete trip management for viewing, editing, deleting, and opening saved AI itineraries will be built in Stage 6.'
    },
    budget: {
      stage: 'Stage 5',
      title: 'Budget Planner',
      icon: 'wallet',
      description: 'Category-wise expense breakdown (Accommodation, Transportation, Food, Activities, Miscellaneous) and editable estimates will be built in Stage 5.'
    },
    saved: {
      stage: 'Stage 6',
      title: 'Saved Places',
      icon: 'bookmark',
      description: 'Dedicated collection of your favourite destinations with quick trip launch actions will be built in Stage 6.'
    },
    settings: {
      stage: 'Stage 9',
      title: 'Settings & Account',
      icon: 'settings',
      description: 'User profile management, password settings, and secure authentication will be connected in Stage 9.'
    }
  }
};
