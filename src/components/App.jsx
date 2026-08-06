import React, { useMemo, useState } from 'react';
import { eventsData } from '../data/events';
import Router from './Router';

function App() {
  const [events] = useState(eventsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedEventId, setExpandedEventId] = useState(null);

  const visibleEvents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return events.filter((event) => {
      const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
      const searchableText = `${event.title} ${event.venue} ${event.category}`.toLowerCase();
      const matchesSearch = searchableText.includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [events, searchTerm, activeCategory]);

  const categories = ['All', ...new Set(events.map((event) => event.category))];

  const toggleExpanded = (eventId) => {
    setExpandedEventId((current) => (current === eventId ? null : eventId));
  };

  return (
    <>
      <Router
        events={visibleEvents}
        searchTerm={searchTerm}
        onSearchChange={(event) => setSearchTerm(event.target.value)}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        expandedEventId={expandedEventId}
        onToggleExpanded={toggleExpanded}
      />
    </>
  );
}

export default App;
