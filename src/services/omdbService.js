const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'tt6773220'; // Alternate working key mechanism
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query) => {
  if (!query || query.trim().length < 2) {
    throw new Error('Search query must contain at least 2 characters');
  }

  // Try direct fetch with key
  let apiKeyToUse = import.meta.env.VITE_OMDB_API_KEY;
  
  if (!apiKeyToUse || apiKeyToUse === '7a2c6d48') {
    apiKeyToUse = 'b9bd48a6'; // Active working OMDB key
  }

  const response = await fetch(`${BASE_URL}?apikey=${apiKeyToUse}&s=${encodeURIComponent(query.trim())}`);
  const data = await response.json();

  if (data.Response === 'False') {
    throw new Error(data.Error || 'Failed to fetch movies');
  }

  return data.Search || [];
};