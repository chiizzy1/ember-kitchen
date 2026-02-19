import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import MenuPreview from "./components/MenuPreview";
import ChefQuote from "./components/ChefQuote";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export default function App() {
  return (
    <div className="bg-background-light text-espresso font-display selection:bg-primary/30">
      <Navbar />
      <Hero />
      <StorySection />
      <MenuPreview />
      <ChefQuote />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Footer />
      <ChatWidget />
    </div>
  );
}
