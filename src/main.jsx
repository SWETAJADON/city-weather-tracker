import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Weatherdataprovider } from './context/Weatherdatacontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Weatherdataprovider>
    <App />
    </Weatherdataprovider>
  </StrictMode>,
)
