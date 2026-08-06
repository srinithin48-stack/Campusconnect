import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import EventsPage from './EventsPage';
import AboutPage from './AboutPage';
import RegisterPage from './RegisterPage';
import ContactPage from './ContactPage';
import Footer from './Footer';

function Router({ events, searchTerm, onSearchChange, categories, activeCategory, onCategoryChange, expandedEventId, onToggleExpanded }) {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/events"
          element={
            <EventsPage
              events={events}
              searchTerm={searchTerm}
              onSearchChange={onSearchChange}
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={onCategoryChange}
              expandedEventId={expandedEventId}
              onToggleExpanded={onToggleExpanded}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default Router;
