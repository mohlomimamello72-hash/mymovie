import React from 'react';
export default function MyReviews(){
  return (
    <div className="container">
      <h2 className="mt-3">My Reviews</h2>
      <p className="text-muted">This page will list reviews by the authenticated user (requires Firestore setup).</p>
    </div>
  );
}
