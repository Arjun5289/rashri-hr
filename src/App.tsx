// src/App.tsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HeroSection from "./components/HeroSection";
import SolutionsSection from "./components/SolutionsSection";
import WhyRashriSection from "./components/WhyRashriSection";
import CTASection from "./components/CTASection";

import { Routes, Route } from "react-router-dom";

import AboutOwner from "./pages/AboutOwner";
import AboutUs from "./pages/AboutUs";           
import Services from "./pages/Services";          
import Careers from "./pages/Careers";            
import TeamPage from "./pages/TeamPage";          
import ForaHR from "./pages/ForaHR";     
import ContactPage from "./pages/ContactPage";         

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <MantineProvider>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <SolutionsSection />
              <WhyRashriSection />
              <CTASection />
            </>
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/about-owner" element={<AboutOwner />} />
        <Route path="/services" element={<Services />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/fora-hr" element={<ForaHR />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </MantineProvider>
  );
}

export default App;
