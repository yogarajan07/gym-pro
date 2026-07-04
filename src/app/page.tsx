import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import WhyChoose from "@/components/About/WhyChoose";
import Membership from "@/components/Membership/Membership";
import Trainers from "@/components/Trainers/Trainers";
import Stats from "@/components/Stats/Stats";
import Facilities from "@/components/Facilities/Facilities";
import Gallery from "@/components/Gallery/Gallery";
import Testimonials from "@/components/Testimonials/Testimonials";
import BMICalculator from "@/components/BMI/BMICalculator";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChoose />
      <Membership />
      <Trainers />
      <Stats />
      <Facilities />
      <Gallery />
      <Testimonials />
      <BMICalculator />
      <Contact />
      <Footer />
    </>
  );
}