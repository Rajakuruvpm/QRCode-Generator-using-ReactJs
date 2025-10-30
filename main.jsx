import React from 'react'
import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import './App.css'
import { QRcode } from './QRcode'
// import './index.css'
import './QRcode.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <App /> */}
     <QRcode/>
  </React.StrictMode>,
)
