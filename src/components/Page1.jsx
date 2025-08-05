
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Page1() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Page 1</h1>
      <p>Welcome to Page 1!</p>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
}

export default Page1;
