import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
        <Testimonials />
        <div className="w-full h-[400px] bg-gray-200 relative">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2610.6094576394336!2d-122.84654368431614!3d49.12595997931464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d970b8863f63%3A0xc30026e63a15998a!2s6330%20134a%20St%2C%20Surrey%2C%20BC%20V3W%205C9!5e0!3m2!1sen!2sca!4v1629828384000!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy"
                title="Google Maps Location"
                className="filter grayscale-[0.5] hover:grayscale-0 transition-all duration-500"
            ></iframe>
        </div>
      </main>
      <Footer />
    </div>
  );
}
