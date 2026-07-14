import { Toaster } from 'react-hot-toast';
import { Outlet } from 'react-router-dom';

import Navigation from '../Navigation/Navigation.jsx';

const MainLayout = () => {
  return (
    <div>
      <Toaster position="top-right" />
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
