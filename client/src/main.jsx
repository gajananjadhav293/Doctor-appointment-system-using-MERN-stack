
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter,Routes,Route } from "react-router";

import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Doctor from './Pages/Doctor';
import Contact from './Pages/Contact';
import Loging from './Pages/Loging';
const root= createRoot(document.getElementById('root'))
root.render(
  <BrowserRouter>
  <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
         <Route path="/Services" element={<Services/>} />
          <Route path="/Doctor" element={<Doctor />} />
           <Route path="/Contact" element={<Contact />} />
            <Route path="/loging" element={<Loging/>} />
  </Routes>
  </BrowserRouter>
)

