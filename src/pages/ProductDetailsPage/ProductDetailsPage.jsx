import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';

import { fetchCamper } from '../../services/camperApi';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [camper, setCamper] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError(false);
        const data = await fetchCamper(id);
        setCamper(data);
      } catch (err) {
        setError(true);
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Something went wrong. Please try again later.</div>;
  if (!camper) return null;

  return (
    <div>ProductDetailsPage - {camper.name}</div>
  );
};

export default ProductDetailsPage;
