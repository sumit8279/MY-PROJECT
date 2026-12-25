import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FeaturedDishes from './components/FeaturedDishes.jsx';
import Footer from './components/Footer.jsx';
import ReservationModal from './components/ReservationModal.jsx';
import DishModal from './components/DishModal.jsx';

export default function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  const handleExploreClick = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="film-grain" aria-hidden="true" />

      <Navbar onReserveClick={() => setReserveOpen(true)} />

      <main>
        <Hero
          onExploreClick={handleExploreClick}
          onReserveClick={() => setReserveOpen(true)}
        />
        <FeaturedDishes onSelectDish={(dish) => setSelectedDish(dish)} />
      </main>

      <Footer onReserveClick={() => setReserveOpen(true)} />

      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onReserve={() => setReserveOpen(true)}
      />
    </>
  );
}
