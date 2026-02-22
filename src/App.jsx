import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import FutureProjects from './components/FutureProjects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import EquipmentRental from './components/EquipmentRental.jsx';
import VegetableSeeds from './components/VegetableSeeds.jsx';
import OrganicFertilizers from './components/OrganicFertilizers.jsx';
import GrowBagKits from './components/GrowBagKits.jsx';
import CropAdvisory from './components/CropAdvisory.jsx';
import AgriculturalPlants from './components/AgriculturalPlants.jsx';
import VegetableSeedlings from './components/VegetableSeedlings.jsx';
import DripIrrigation from './components/DripIrrigation.jsx';
const App = () => (
  <>
    <Header />
    <Routes>
      <Route path="/" element={
        <>
    <Hero />
    <Services />
    <About />
    <FutureProjects />
    <Contact />
        </>
      } />
      <Route path="/crop-advisory" element={<CropAdvisory />} />
      <Route path="/agricultural-plants" element={<AgriculturalPlants />} />
      <Route path="/vegetable-seedlings" element={<VegetableSeedlings />} />
      <Route path="/drip-irrigation" element={<DripIrrigation />} />
      <Route path="/equipment-rental" element={<EquipmentRental />} />
      <Route path="/vegetable-seeds" element={<VegetableSeeds />} />
      <Route path="/organic-fertilizers" element={<OrganicFertilizers />} />
      <Route path="/grow-bag-kits" element={<GrowBagKits />} />
    </Routes>
    <Footer />
  </>
);
export default App;
