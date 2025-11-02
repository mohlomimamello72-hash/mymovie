import React, { useEffect, useState } from 'react';
import { getMovie } from '../services/api';
import { useParams } from 'react-router-dom';

export default function Details(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovie(id).then(r => setMovie(r.data)).catch(()=>{});
  }, [id]);

  if(!movie) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <div className="row mt-4">
        <div className="col-md-4">
          <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : ''} style={{width:'100%'}} />
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <p style={{color:'#bbb'}}>{movie.release_date} • {movie.runtime} min</p>
          <p>{movie.overview}</p>
          <hr />
          <h4>Reviews</h4>
          <p className="text-muted">Review functionality uses Firestore (add/edit/delete) — UI will appear after you connect Firebase.</p>
        </div>
      </div>
    </div>
  );
}
