import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AllGallery from './components/AllGallery';
import Gallery, { photos } from './components/Gallery';
import CircularGallery from './components/CircularGallery';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';


function App() {
  const [activeCategory, setActiveCategory] = useState('weddings');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Hero />
      <AllGallery />
      <About />
     
      <Services />
      <Gallery activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <CircularGallery photos={photos} />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
