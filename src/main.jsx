import React from 'react';
import { createRoot } from 'react-dom/client';
import Home from 'Assets/Pages/Home.jsx';
import MyApp from './app';

const rootElement = document.getElementById('root');

const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    {/* <Home /> */}
    <MyApp/>
  </React.StrictMode>
);