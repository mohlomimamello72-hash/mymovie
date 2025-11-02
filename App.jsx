import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [recommended, setRecommended] = useState([]);

  // Fetch recommended movies
  useEffect(() => {
    async function fetchRecommended() {
      try {
        const res = await axios.get('http://localhost:5001/api/search?q=avengers');
        setRecommended(res.data.Search || []);
      } catch (err) {
        console.error(err);
      }
    }
    fetchRecommended();
  }, []);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const res = await axios.get(`http://localhost:5001/api/search?q=${query}`);
      setMovies(res.data.Search || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container text-center mt-5 text-white" style={{ backgroundColor: '#141414', minHeight: '100vh' }}>
      <h1 className="mb-4 app-title">MyMovies</h1>

      <form onSubmit={searchMovies} className="mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="form-control mb-2"
        />
        <button type="submit" className="btn btn-danger btn-block">Search</button>
      </form>

      {/* Recommended movies */}
      {!movies.length && (
        <>
          <h3 className="text-start mb-3">Recommended Movies</h3>
          <div className="d-flex overflow-auto gap-3 mb-4">
            {recommended.map((movie) => (
              <div key={movie.imdbID} className="card bg-black text-white" style={{ minWidth: '180px' }}>
                <img src={movie.Poster} alt={movie.Title} className="card-img-top" />
                <div className="card-body">
                  <h5 className="card-title">{movie.Title}</h5>
                  <p className="card-text">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Search results */}
      {movies.length > 0 && (
        <div className="row">
          {movies.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.imdbID}>
              <div className="card bg-black text-white">
                <img src={movie.Poster} alt={movie.Title} className="card-img-top" />
                <div className="card-body">
                  <h5 className="card-title">{movie.Title}</h5>
                  <p className="card-text">{movie.Year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;



