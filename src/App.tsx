import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import About from "./components/About";
import ClinicInside from "./components/ClinicInside";
import Treatments from "./components/Treatments";
import ToothExperience from "./components/ToothExperience";
import Doctor from "./components/Doctor";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Appointment from "./components/Appointment";
import Location from "./components/Location";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Trust />
        <About />
        <ClinicInside />
        <Treatments />
        <ToothExperience />
        <Doctor />
        <WhyChooseUs />
        <Reviews />
        <Gallery />
        <Contact />
        <Appointment />
        <Location />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
