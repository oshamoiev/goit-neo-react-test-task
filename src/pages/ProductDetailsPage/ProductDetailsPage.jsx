import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { fetchCamper } from '../../services/camperApi';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [camper, setCamper] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchCamper(id);
        setCamper(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!camper) return null;

  return (
    <div>ProductDetailsPage - {camper.name}</div>
  );
};

export default ProductDetailsPage;
