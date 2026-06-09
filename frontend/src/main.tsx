import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.tsx'

// BrowserRouter enables client-side routing for all pages in the app.
createRoot(document.getElementById('root')!).render(
    <BrowserRouter >
  <StrictMode> 
    <App />
  </StrictMode>
  </BrowserRouter >



);