import { Footer } from "../components/Footer";
import Ourcars from "../components/Ourcars";
// import OurOffers from "../components/OurOffers";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import CTA from "../components/CTA";
import FilterByCategory from "../components/FilterBycategory";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <NavBar />

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <Features />
      {/* Our Vehicles Section */}
      {/* <Ourcars /> */}
      <FilterByCategory />
      {/* CTA Section */}
      <CTA />
      {/* Our Offers */}

      {/* Footer */}
      <Footer />
    </div>
  );
}
