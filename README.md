# CampusConnect

CampusConnect has been upgraded into a modular React application while preserving the existing UI. The app now uses reusable components, React state, props-based communication, and a simple form with isolated state.

## Features

- React-based single-page experience with the same visual layout
- Reusable components for the navbar, hero, event list, event cards, and contact form
- State-driven search and category filtering using useState
- Expand/collapse event details controlled by component state
- Nested component communication through props
- Simple contact form with local form state

## Project Structure

- index.html - Main HTML entry page
- src/main.jsx - React entry point
- src/components/App.jsx - Main app component and child components
- src/data/events.js - Event data source
- styles.css - Existing styling reused for the UI
- ai-docs/milestones.md - Development milestones and planning notes

## How to View the Project

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Technologies Used

- React
- Vite
- HTML
- CSS
- JavaScript
