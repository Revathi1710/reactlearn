import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        setLoading(true);
        const response = await axios.get(url);
        // If your API returns an object containing products, target response.data.products
        setData(response.data.products || response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch');
        console.error('Fetching API call error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUrl();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;