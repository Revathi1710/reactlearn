import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Card = React.memo(({ p, isSaved, onSave }) => {
  const { theme } = useTheme();
  console.log('Card rendered:', p.id);

  const dark = theme === 'dark';

  return (
    <div className="col-sm-4 mb-3">
      <div
        className="card h-100"
        style={{
          background: dark ? '#222' : '#fff',
          color: dark ? '#fff' : '#000',
        }}
      >
        <img src={p.thumbnail} className="card-img-top" alt={p.title} />
        <div className="card-body">
          <h5>{p.title}</h5>
          <p>{p.description}</p>
          <p>Price: ${p.price}</p>
          <button
            className={`btn btn-sm ${isSaved ? 'btn-danger' : 'btn-outline-primary'}`}
            onClick={() => onSave(p.id)}
          >
            {isSaved ? 'Unsave' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
});

export default Card;