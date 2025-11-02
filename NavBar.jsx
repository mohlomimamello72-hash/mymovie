import React from 'react';
import { Link } from 'react-router-dom';
import { useFirebase } from '../services/firebase';

export default function NavBar(){
  const { user, signInWithGoogle, signOutUser } = useFirebase();
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand text-white" to="/">MyMovies</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/search">Browse</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/myreviews">My Reviews</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          </ul>
          <div className="d-flex">
            {user ? (
              <>
                <span className="me-2 align-self-center">{user.displayName || user.email}</span>
                <button className="btn btn-outline-light" onClick={signOutUser}>Logout</button>
              </>
            ) : (
              <button className="btn btn-danger" onClick={signInWithGoogle}>Sign in with Google</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
