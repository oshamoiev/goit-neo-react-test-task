import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div>
      <div>404</div>
      <h1>Page not found</h1>
      <p>The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default NotFoundPage;
