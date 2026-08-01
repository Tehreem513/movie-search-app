import React from 'react';

export const MovieDetailsModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#1f1f1f',
          color: '#fff',
          borderRadius: '12px',
          maxWidth: '500px',
          width: '100%',
          padding: '25px',
          position: 'relative',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          fontFamily: 'sans-serif',
          textAlign: 'center'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '16px'
          }}
        >
          ✕
        </button>

        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}
          alt={movie.Title}
          style={{ width: '200px', height: '290px', objectFit: 'cover', borderRadius: '8px', marginBottom: '15px' }}
        />

        <h2 style={{ margin: '10px 0', fontSize: '22px' }}>{movie.Title}</h2>
        <p style={{ color: '#007bff', fontWeight: 'bold', fontSize: '15px', margin: '5px 0' }}>
          📅 Release Year: {movie.Year}
        </p>
        <p style={{ color: '#aaa', fontSize: '14px', margin: '5px 0' }}>
          🆔 IMDb ID: {movie.imdbID}
        </p>
        <p style={{ color: '#ccc', fontSize: '13px', marginTop: '15px', lineHeight: '1.5' }}>
          Type: {movie.Type ? movie.Type.toUpperCase() : 'MOVIE'}
        </p>
      </div>
    </div>
  );
};