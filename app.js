const events = [
  {
    id: 1,
    title: 'AI Hackathon Sprint',
    category: 'Technical',
    date: 'August 12, 2026',
    venue: 'Innovation Lab',
    description: 'A fast-paced coding challenge for students building smart campus solutions.',
    details: ['Team of 3 to 5 members', 'Prizes for top prototypes', 'Open to all departments']
  },
  {
    id: 2,
    title: 'Design Thinking Workshop',
    category: 'Workshop',
    date: 'August 20 2026',
    venue: 'Designing Lab',
    description: 'Learn how to turn ideas into user-friendly experiences through guided exercises.',
    details: ['Hands-on activity sheets', 'Mentor support included', 'Beginner friendly']
  },
  {
    id: 3,
    title: 'Cultural Fest Parade',
    category: 'Cultural',
    date: 'August 30, 2026',
    venue: 'Main Auditorium',
    description: 'Enjoy music, dance, and student performances in a vibrant night celebration.',
    details: ['Food stalls available', 'Live performances from clubs', 'Free entry for students']
  },
  {
    id: 4,
    title: 'Intercollege Football Cup',
    category: 'Sports',
    date: 'September 2, 2026',
    venue: 'Athletic Ground',
    description: 'Cheer for the college team in a high-energy match with friendly competition.',
    details: ['Matches begin at 4 PM', 'Spectator seating available', 'Merchandise booth on site']
  },
  {
  id: 5,
  title: 'Startup Innovation Meetup',
  category: 'Technical',
  date: 'September 22, 2026',
  venue: 'Innovation Lab',
  description: 'Meet aspiring entrepreneurs and learn how to transform innovative ideas into successful startups.',
  details: ['Startup founder interactions', 'Networking session', 'Idea pitching opportunity']
},
{
id: 10,
  title: 'Coding Bootcamp',
  category: 'Workshop',
  date: 'October 2, 2026',
  venue: 'Computer Lab',
  description: 'Improve your programming skills through practical coding sessions and problem-solving challenges.',
  details: ['JavaScript and React sessions', 'Hands-on coding exercises', 'Participation certificate']
},
];

const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const eventsGrid = document.getElementById('events-grid');
const resultsCount = document.getElementById('results-count');
const navLinks = document.querySelectorAll('.nav-link');

let activeCategory = 'All';
let expandedEventId = null;

function getVisibleEvents() {
  const searchText = searchInput.value.trim().toLowerCase();

  return events.filter((event) => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    const searchableText = `${event.title} ${event.venue} ${event.category}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchText);

    return matchesCategory && matchesSearch;
  });
}

function renderEvents() {
  const visibleEvents = getVisibleEvents();
  eventsGrid.innerHTML = '';

  if (visibleEvents.length === 0) {
    eventsGrid.innerHTML = '<div class="event-card"><h3>No events found</h3><p>Try a different keyword</p></div>';
    resultsCount.textContent = 'Showing 0 events';
    return;
  }

  resultsCount.textContent = `Showing ${visibleEvents.length} event${visibleEvents.length > 1 ? 's' : ''}`;

  visibleEvents.forEach((event) => {
    const card = document.createElement('article');
    const isExpanded = event.id === expandedEventId;
    card.className = `event-card${isExpanded ? ' active' : ''}`;

    card.innerHTML = `
      <div class="event-head">
        <span class="category-pill">${event.category}</span>
        <strong>📅 ${event.date}</strong>
      </div>
      <h3>${event.title}</h3>
      <p>📍 ${event.venue}</p>
      <p>${event.description}</p>
      <button class="detail-btn" type="button" data-event-id="${event.id}">${isExpanded ? 'Hide Details' : 'View Details'}</button>
      <div class="event-details" ${isExpanded ? '' : 'hidden'}>
        <ul>
          ${event.details.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `;

    eventsGrid.appendChild(card);
  });
}

categoryFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;

  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter-btn').forEach((filterButton) => {
    filterButton.classList.toggle('active', filterButton.dataset.category === activeCategory);
  });

  renderEvents();
});

searchInput.addEventListener('input', renderEvents);

eventsGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-event-id]');
  if (!button) return;

  const eventId = Number(button.dataset.eventId);
  expandedEventId = expandedEventId === eventId ? null : eventId;
  renderEvents();
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

renderEvents();
