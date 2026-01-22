import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeaturedSection from "../components/FeaturedSection";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />

      {/* FEATURED BLOGS */}
      <FeaturedSection />

      <Footer />
    </>
  );
}
