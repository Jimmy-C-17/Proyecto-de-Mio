import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ¡No hay <BrowserRouter> aquí! (Lo cual es correcto) */}
    <App />
  </React.StrictMode>,
);