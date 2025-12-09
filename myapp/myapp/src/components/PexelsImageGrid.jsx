import React, { useState } from 'react';
import { usePexelsImages } from '../hooks/usePexelsImages';

function PexelsImageGrid({ initialQuery, title }) {
  const [search, setSearch] = useState(initialQuery || 'agriculture');
  const { images, loading, error, setQuery } = usePexelsImages(search, 12);

  const onSubmit = (e) => {
    e.preventDefault();
    setQuery(search.trim() || 'agriculture');
  };

  return (
    <div className="mt-4">
      {title && <h3 className="mb-3">{title}</h3>}

      <form onSubmit={onSubmit} className="d-flex mb-3" role="search">
        <input
          type="text"
          className="form-control me-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search agriculture images (e.g. tomato disease, seeds, pesticides)"
        />
        <button className="btn btn-success" type="submit">
          Search
        </button>
      </form>

      {loading && <p>Loading images...</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row g-3">
        {images.map((url, index) => (
          <div key={index} className="col-6 col-md-3">
            <img
              src={url}
              alt={`Pexels result ${index + 1}`}
              className="img-fluid rounded"
              style={{ objectFit: 'cover', width: '100%', height: '150px' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PexelsImageGrid;
