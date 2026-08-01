import React from 'react';
import { useFavorites } from '../../context/FavoritesContext';

export const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif', color: '#fff' }}>
      <h2 style={{ textAlign: 'center' }}>❤️ Your Favorite Movies</h2>

      {favorites.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888', marginTop: '30px' }}>No favorite movies added yet!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '30px' }}>
          {favorites.map((movie) => (
            <div key={movie.imdbID} style={{ border: '1px solid #333', borderRadius: '10px', padding: '12px', textAlign: 'center', background: '#1a1a1a' }}>
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}
                alt={movie.Title}
                style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '6px' }}
              />
              <h3 style={{ fontSize: '15px', margin: '10px 0 5px', color: '#fff' }}>{movie.Title}</h3>
              <p style={{ margin: '0 0 10px', color: '#888', fontSize: '13px' }}>{movie.Year}</p>
              <button
                onClick={() => toggleFavorite(movie)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                🗑️ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};