import React, { useState } from 'react';
import { eventsData } from '../data/events';

function RegistrationForm() {
  const [formData, setFormData] = useState({ name: '', email: '', department: '', year: '', event: eventsData[0]?.title || '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Thanks ${formData.name || 'there'}! Your registration request for ${formData.event} has been received.`);
  };

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <div className="section-heading compact highlight">
        <h3>Event Registration</h3>
      </div>
      <label>
        <span>Name</span>
        <input name="name" value={formData.name} onChange={handleChange} required />
      </label>
      <label>
        <span>Email</span>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
      </label>
      <div className="form-row">
        <label>
          <span>Department</span>
          <input name="department" value={formData.department} onChange={handleChange} placeholder="e.g. Computer Science" required />
        </label>
        <label>
          <span>Year of study</span>
          <select name="year" value={formData.year} onChange={handleChange} required>
            <option value="">Select year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </label>
      </div>
      <label>
        <span>Preferred event</span>
        <select name="event" value={formData.event} onChange={handleChange}>
          {eventsData.map((ev) => (
            <option key={ev.id ?? ev.title} value={ev.title}>{ev.title}</option>
          ))}
        </select>
      </label>
      <button className="detail-btn" type="submit">Register now</button>
    </form>
  );
}

export default RegistrationForm;
