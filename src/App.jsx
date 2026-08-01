import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/home/Home';
import { Favorites } from './pages/favorites/Favorites'; // 'favorites' lowercase folder path
import { Auth } from './pages/Auth/Auth';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>
      </Router>
    </FavoritesProvider>
  );
}

export default App;