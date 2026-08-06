import React from 'react';

const statItems = [
  { value: '8+', label: 'Campus Events' },
  { value: '7', label: 'Active Clubs' },
  { value: '250+', label: 'Student Registrations' },
  { value: '8', label: 'Upcoming Events' }
];

function Stats() {
  return (
    <section className="stats-section" aria-label="Portal highlights">
      {statItems.map((item) => (
        <article key={item.label} className="stat-card">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  );
}

export default Stats;
