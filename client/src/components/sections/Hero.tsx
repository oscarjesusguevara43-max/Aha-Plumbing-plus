import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@assets/stock_images/professional_plumber_87f6171c.jpg";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-primary/40 z-10 mix-blend-multiply" 
          aria-hidden="true" 
        />
        <div 
          className="absolute inset-0 bg-black/30 z-10" 
          aria-hidden="true" 
        />
        <img
          src={heroImage}
          alt="Professional plumber working"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="container relative z-20 px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight drop-shadow-lg">
            Reliable Plumbing. <br/>
            <span className="text-white">Honest Service.</span>
          </h1>
          <p className="font-body text-lg md:text-xl lg:text-2xl mb-10 text-gray-100 max-w-2xl mx-auto font-light">
            Serving Surrey and the Lower Mainland with expert plumbing and heating solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-sm w-full sm:w-auto font-semibold border-2 border-transparent"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Request a Quote
            </Button>
            <Button 
              size="lg" 
              className="bg-destructive hover:bg-destructive/90 text-white px-8 py-6 text-lg rounded-sm w-full sm:w-auto font-semibold shadow-lg shadow-destructive/20"
              onClick={() => window.location.href = 'tel:+16045557890'}
            >
              Emergency Call
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-8 h-8 opacity-80" />
      </motion.div>
    </section>
  );
}
