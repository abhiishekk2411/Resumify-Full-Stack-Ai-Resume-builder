import Banner from "../components/Home/Banner";
import CTA from "../components/Home/CTA";
import Features from "../components/Home/Features";
import Footer from "../components/Home/Footer";
import HeroSection from "../components/Home/HeroSection";
import Testimonials from "../components/Home/Testimonials";

const Home = () => {
  return (
    <>
      <Banner />
      <HeroSection/>
      <Features/>
      <Testimonials/>
      <CTA/>
      <Footer/>
    </>
  );
};

export default Home;
