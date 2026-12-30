import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import useFetch from './UseFetch';
import useDebounce from '../hooks/useDebounce';
import { useTheme } from '../context/ThemeContext';
import Card from './Card';

const AllProperty = () => {
  // ---------- ALL HOOKS TOP-LA (early return-ku mela) ----------
  const { data: property, loading, error } = useFetch('https://dummyjson.com/products?limit=100');
  const { theme, toggleTheme } = useTheme();

  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('saved')) || [];   // refresh-ku aprm kooda irukkum
    } catch {
      return [];
    }
  });

  const debouncedSearch = useDebounce(search, 500);
  const inputRef = useRef(null);

  // page load-la search box focus
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // saved maarum pothu localStorage-la save
  useEffect(() => {
    localStorage.setItem('saved', JSON.stringify(saved));
  }, [saved]);

  // filter: search / maxPrice / data maarina mattum run aagum
  const filtered = useMemo(() => {
    console.log('Filtering...');
    return property.filter((p) => {
      const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchPrice = maxPrice === '' || p.price <= Number(maxPrice);
      return matchSearch && matchPrice;
    });
  }, [property, debouncedSearch, maxPrice]);

  // same function reference, so React.memo Card skip aagum
  const handleSave = useCallback((id) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  // ---------- EARLY RETURNS (hooks-ku aprm) ----------
  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  const dark = theme === 'dark';

  return (
    <div
      className="container py-3"
      style={{
        minHeight: '100vh',
        background: dark ? '#111' : '#f8f9fa',
        color: dark ? '#fff' : '#000',
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Saved: {saved.length}</h4>
        <button className="btn btn-secondary" onClick={toggleTheme}>
          {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <div className="row mb-3">
        <div className="col-md-8">
          <input
            ref={inputRef}
            className="form-control"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <input
            type="number"
            className="form-control"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <p>Showing {filtered.length} results</p>

      <div className="row">
        {filtered.map((p) => (
          <Card key={p.id} p={p} isSaved={saved.includes(p.id)} onSave={handleSave} />
        ))}
      </div>
    </div>
  );
};

export default AllProperty;