import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const Navbar = () => {
  const { favorites } = useFavorites();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      background: '#1f1f1f',
      color: '#fff',
      marginBottom: '20px'
    }}>
      <h2 style={{ margin: 0, fontSize: '20px' }}>🎬 MovieApp</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <Link to="/favorites" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>
          Favorites ❤️ <span style={{ background: '#dc3545', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>{favorites.length}</span>
        </Link>
        <Link to="/auth" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
      </div>
    </nav>
  );
};