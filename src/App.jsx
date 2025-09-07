import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import IntroSection from './components/IntroSection';
import Dissertation from './components/Disertation';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItworks';
import Testimonials from './components/Testinomial';
import Advantages from './components/Advantage';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <IntroSection />
              <HowItWorks />
              <Testimonials />
              <Advantages />
              <Footer />
            </>
          }
        />
        {/* <Route path="/form" element={<Dissertation />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
