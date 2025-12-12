import Navbar from "./components/navbar";
import HeroSection from "./components/herosection";
import PillarSection from "./components/pillarsection";
import ScheduleSection from "./components/ScheduleSection";
import CardGallery from "./components/cardgallery";
import Testimonial from "./components/testimonial";
import Footer from "./components/footer";

import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PillarSection />
      <ScheduleSection />
      <CardGallery />
      <Testimonial /> 
      <Footer />
    </>
  );
}
