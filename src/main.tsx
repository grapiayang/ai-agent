import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// CSS is now loaded via index.html link tag to ensure compatibility in preview environments
// import './styles/global.css'; 

console.log('Initializing App...');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("Failed to find the root element");
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}