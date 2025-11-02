import React, { useState } from 'react';
import { searchMovies } from '../services/api';
import { Link } from 'react-router-dom';

export default function Search(){
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const doSearch = async (e) => {
    e.preventDefault();
    const r = await searchMovies(q);
    setResults(r.data.results || []);
  };
  return (
    <div className="container">
      <h2 className="mt-3">Search Movies</h2>
      <form onSubmit={doSearch} className="input-group my-3">
        <input className="form-control" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title..." />
        <button className="btn btn-danger" type="submit">Search</button>
      </form>
      <div className="movie-grid">
        {results.map(m => (
          <div key={m.id} className="movie-card card">
            <Link to={`/movie/${m.id}`}>
              <img src={m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Image'} alt={m.title} />
              <div style={{padding:'0.5rem'}}>
                <strong>{m.title}</strong>
                <div style={{color:'#bbb'}}>{m.release_date}</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
