// Import createRoot method to render the React app
import { createRoot } from 'react-dom/client'
// Import BrowserRouter for routing between pages
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'


// Render the React application inside the 'root' div of index.html
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
