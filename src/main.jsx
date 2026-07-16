import './index.css';
import 'modern-normalize/modern-normalize.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import iconSprite from './assets/icomoon/icons.svg?raw';
import App from './components/App/App.jsx';
import store from './store/store.js';

const spriteContainer = document.createElement('div');
spriteContainer.style.display = 'none';
spriteContainer.innerHTML = iconSprite;
document.body.prepend(spriteContainer);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </Provider>,
);
