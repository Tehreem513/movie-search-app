import { useState } from 'react';
import { searchMovies } from '../../services/omdbService';

export const useHomeViewModel = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    
    if (!query.trim()) {
      setError('Please enter a movie title to search');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const results = await searchMovies(query);
      setMovies(results);
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    handleSearch,
  };
};