import React from 'react';
import { useNavigate } from 'react-router-dom';
      

function Boxes() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {[1, 2, 3].map((num) => (
        <div key={num} className="box">
          <h2>Box {num}</h2>
          <button onClick={() => navigate(`/page${num}`)}>Go to Page {num}</button>
        </div>
      ))}
    </div>
  );
}

export default Boxes;
