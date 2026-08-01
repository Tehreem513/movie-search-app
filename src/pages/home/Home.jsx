import React, { useState } from 'react';
import { useHomeViewModel } from './useHomeViewModel';
import { useFavorites } from '../../context/FavoritesContext';
import { MovieDetailsModal } from '../../components/MovieDetailsModal';

export const Home = () => {
  const { query, setQuery, movies, loading, error, handleSearch } = useHomeViewModel();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>🎬 Movie Search App</h1>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Search movies (e.g. Batman, Spiderman)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }}
        />
        <button type="submit" style={{ padding: '12px 24px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Search
        </button>
      </form>

      {loading && <p style={{ textAlign: 'center' }}>Loading movies...</p>}
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {movies.map((movie) => {
          const fav = isFavorite(movie.imdbID);
          return (
            <div 
              key={movie.imdbID} 
              style={{ border: '1px solid #333', borderRadius: '10px', padding: '12px', textAlign: 'center', background: '#1a1a1a' }}
            >
              <div 
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedMovie(movie)}
              >
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}
                  alt={movie.Title}
                  style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <h3 style={{ fontSize: '15px', margin: '10px 0 5px', color: '#fff' }}>{movie.Title}</h3>
                <p style={{ margin: '0 0 10px', color: '#888', fontSize: '13px' }}>{movie.Year}</p>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(movie);
                }}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: fav ? '#dc3545' : '#28a745',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {fav ? '❤️ Remove Favorite' : '🤍 Add to Favorites'}
              </button>
            </div>
          );
        })}
      </div>

      {selectedMovie && (
        <MovieDetailsModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
};