import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// ✅ Import CartProvider from the context file
import { CartProvider } from './context/CartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ✅ Wrap App in CartProvider */}
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
);
