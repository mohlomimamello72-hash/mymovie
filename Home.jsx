import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div>
      <header className="hero text-center">
        <div className="container">
          <h1 style={{color:'#fff'}}>Welcome to MyMovies</h1>
          <p style={{color:'#ddd'}}>Search movies, write reviews, and share your opinions.</p>
          <Link to="/search" className="btn btn-primary">Browse Movies</Link>
        </div>
      </header>
      <section className="container">
        <h3 className="mt-4">How it works</h3>
        <p>Sign in, search a movie, view details and add your review.</p>
      </section>
      <footer className="footer">Made for submission — MyMovies</footer>
    </div>
  );
}
