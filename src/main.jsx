import { createRoot } from 'react-dom/client'
import {App} from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
//console.log('hidscвысвы')
createRoot(document.getElementById('root')).render(
  <BrowserRouter basename='/xwStore/'>
    <App/>
  </BrowserRouter>
)
