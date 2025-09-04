import { StrictMode } from 'react';  // Import StrictMode
import { createRoot } from 'react-dom/client';  // Import createRoot for React 18+
import { BrowserRouter } from 'react-router-dom';  // Import BrowserRouter
import './index.css';  // Your global styles
import App from './App';  // Import your main App component

// Create the root element for rendering the app
const root = createRoot(document.getElementById('root')); 

root.render(
  <StrictMode>
    <BrowserRouter>  {/* Wrap the App component with BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>
);
