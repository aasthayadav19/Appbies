import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Download from './components/Download';
import Features  from './components/Features';
import Whychoose from './components/Whychoose';
import Appscreenshot from './components/Appscreenshot';
import Videoshowcase from './components/Videoshowcase';
import Updates from './components/Updates';
import Support from './components/Support';
import Footer from './components/Footer';
import './styles/App.css'

function App() {
  return (
   <>
    <Hero/>
    <Download/>
    <Features/>
    <Whychoose/>
    <Appscreenshot/>
    <Videoshowcase/>
    <Updates/>
    <Support/>
    <Footer/>
   </>
  );
  
}

export default App
