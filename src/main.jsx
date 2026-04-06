import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Generalinfo, { Education, Experience } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Generalinfo/>
    <Experience/>
    <Education/>
  </StrictMode>,
)
