
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './pages/home'
import Services from './pages/services';
import Contact from './pages/contact';
import AboutUs from './pages/aboutus';
import PatientGallery from './pages/patientgallery';
/* import './App.css' */

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}/>
       <Route path="/aboutus" element={<AboutUs/>}/>
       <Route path="/patientgallery" element={<PatientGallery/>}/> 
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
