import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Final from './Final.jsx'
import App from "./App.jsx"




createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Final /> */}
    <App/>
  </StrictMode>
)
