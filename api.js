import axios from 'axios';
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export const searchMovies = (q) => axios.get(`${API_BASE}/api/search`, { params: { q }});
export const getMovie = (id) => axios.get(`${API_BASE}/api/movie/${id}`);
