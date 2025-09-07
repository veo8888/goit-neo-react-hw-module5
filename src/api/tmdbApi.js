import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_ACCESS_TOKEN}`,
  },
});

export const getTrendingMovies = async () => {
  const { data } = await api.get('/trending/movie/day');
  return data.results;
};

export const searchMovies = async query => {
  const { data } = await api.get('/search/movie', {
    params: { query, include_adult: false, language: 'en-US' },
  });
  return data.results;
};

export const getMovieDetails = async id => {
  const response = await api.get(`/movie/${id}`);
  return response.data;
};

export const getMovieCredits = async id => {
  const response = await api.get(`/movie/${id}/credits`);
  return response.data;
};

export const getMovieReviews = async id => {
  const response = await api.get(`/movie/${id}/reviews`);
  return response.data;
};
