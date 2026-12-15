import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter allows the app to respond to URL changes in a particular way, always wraps app.jsx */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
