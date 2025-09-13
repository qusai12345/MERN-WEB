import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ✅ إضافة `BrowserRouter`
import './App.css';
import Auth from './Auth';

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Auth />
  </BrowserRouter>
);
