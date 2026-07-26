import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './style/Skeleton.css';
import './style/Responsive.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { loadModules } from 'esri-loader';

// Example: dynamically load requestRender when needed
let requestRender;
loadModules(['esri/views/3d/externalRenderers']).then(([externalRenderers]) => {
  requestRender = externalRenderers.requestRender;
  // You can now use requestRender in your app
  // For example: requestRender(view);
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();