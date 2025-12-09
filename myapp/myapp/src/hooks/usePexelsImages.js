import { useEffect, useState } from 'react';

export function usePexelsImages(defaultQuery, perPage = 10) {
  const [query, setQuery] = useState(defaultQuery);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    let cancelled = false;

    async function fetchImages() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/images?query=${encodeURIComponent(query)}&per_page=${perPage}`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to fetch images');
        }
        if (!cancelled) {
          setImages(data.images || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to fetch images');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchImages();

    return () => {
      cancelled = true;
    };
  }, [query, perPage]);

  return { images, loading, error, setQuery };
}
