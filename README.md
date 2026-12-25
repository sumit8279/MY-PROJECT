# FLAVORA

**Taste Beyond Imagination.** FLAVORA is a cinematic fine-dining restaurant website concept built with React and Vite. It showcases signature dishes, restaurant information, and an interactive table-reservation experience.

## Features

- Responsive landing page with mobile navigation
- Cinematic video hero with a local poster-image fallback
- Animated featured-dish cards and detailed dish dialogs
- Reservation form with guest, date, and seating-time selection
- Motion effects that respect the visitor's reduced-motion preference

## Tech Stack

- React 18
- Vite
- Framer Motion
- Lucide React

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd <your-repository>
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
  components/   Reusable page sections and dialogs
  data/         Featured dish and hero video content
  App.jsx       Main page composition and UI state
  index.css     Global styles
public/
  images/       Restaurant and dish imagery
```

## Reservation Demo

The reservation form currently runs entirely in the browser and displays a confirmation state. This project does not include a backend, database, or reservation delivery service, so submitted details are not saved or sent anywhere.

## Media

Dish photography and the hero poster are served from `public/images/`. Hero video clips are loaded from Pexels, so video playback requires an internet connection; the local poster image is used as a fallback.

## License

No license has been specified yet. Please contact the repository owner before using or distributing this project.
