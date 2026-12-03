import { useEffect, useState } from 'react';
import './App.css';
import { tourismData } from './data/tourismData';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Tours from './components/Tours';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import Services from './components/Services';
import Maps from './components/Maps';
import About from './components/About';
import Contact from './components/Contact';
import TourModal from './components/TourModal';
import ItineraryDrawer from './components/ItineraryDrawer';
import SearchModal from './components/SearchModal';
import Footer from './components/Footer';

function App() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('arasi-theme') || 'dark';
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('arasi-itinerary');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('arasi-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('arasi-itinerary', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setItineraryOpen(false);
        setSelectedTour(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSaveTour = (tourId) => {
    setSavedIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const savedTours = tourismData.tours.filter((t) => savedIds.includes(t.id));

  return (
    <div className="app">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        savedCount={savedIds.length}
        onOpenItinerary={() => setItineraryOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      <Home
        data={tourismData}
        onQuickSearch={(q) => {
          setCategoryFilter('all');
          setSearchQuery(q);
        }}
        onSelectCategory={(cat) => {
          setSearchQuery('');
          setCategoryFilter(cat);
        }}
      />

      <Tours
        data={tourismData}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        setSelectedTour={setSelectedTour}
        savedIds={savedIds}
        onToggleSave={toggleSaveTour}
      />

      <Services data={tourismData} />

      <Gallery data={tourismData} />

      <Packages data={tourismData} />

      <Maps
        data={tourismData}
        onExploreDestination={(destQuery) => {
          setCategoryFilter('all');
          setSearchQuery(destQuery);
        }}
      />

      <About data={tourismData} />

      <Contact data={tourismData} />

      <TourModal
        selectedTour={selectedTour}
        setSelectedTour={setSelectedTour}
        isSaved={selectedTour ? savedIds.includes(selectedTour.id) : false}
        onToggleSave={toggleSaveTour}
      />

      <ItineraryDrawer
        isOpen={itineraryOpen}
        onClose={() => setItineraryOpen(false)}
        savedTours={savedTours}
        onRemoveTour={(id) => setSavedIds((prev) => prev.filter((x) => x !== id))}
        onClearAll={() => setSavedIds([])}
        onSelectTour={(tour) => setSelectedTour(tour)}
      />

      {searchModalOpen && (
        <SearchModal
          onClose={() => setSearchModalOpen(false)}
          tours={tourismData.tours}
          onSelectTour={(tour) => setSelectedTour(tour)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
