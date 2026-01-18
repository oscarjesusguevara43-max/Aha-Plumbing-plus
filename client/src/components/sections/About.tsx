import { CheckCircle, Shield, Clock, Award } from "lucide-react";
import founderImage from "/attached_assets/plumber-doing-maintenance-jobs-for-water-and-heating-systems-H_1768703237117.jpg";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-destructive font-bold uppercase tracking-wider mb-2 text-sm">About Aha Plumbing</h4>
            <h2 className="text-4xl font-heading font-bold text-primary mb-6">Built on Integrity & Expertise</h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in Surrey, Aha Plumbing & Heating Ltd. started with a simple mission: to provide honest, high-quality plumbing services without the upsell. We treat every home as if it were our own, ensuring that every repair is done right the first time.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              With over 15 years of experience serving the Lower Mainland, our team has handled everything from emergency pipe bursts to complex heating system installations. We pride ourselves on clear communication and transparent pricing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                <span className="block text-3xl font-bold text-primary mb-1">15+</span>
                <span className="text-sm text-gray-500 font-medium">Years Exp.</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                <span className="block text-3xl font-bold text-primary mb-1">500+</span>
                <span className="text-sm text-gray-500 font-medium">Happy Clients</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-100">
                <span className="block text-3xl font-bold text-primary mb-1">24/7</span>
                <span className="text-sm text-gray-500 font-medium">Support</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600 w-5 h-5" />
                <span className="font-medium text-gray-700">Fully Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600 w-5 h-5" />
                <span className="font-medium text-gray-700">Upfront Pricing - No Surprises</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600 w-5 h-5" />
                <span className="font-medium text-gray-700">Satisfaction Guaranteed</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-4 -left-4 w-full h-full border-4 border-primary/10 rounded-lg z-0 transform -translate-x-4 -translate-y-4"></div>
            <img 
              src={founderImage} 
              alt="Founder of Aha Plumbing" 
              className="relative z-10 w-full h-auto rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-6 shadow-xl rounded-lg z-20 max-w-xs border-l-4 border-destructive hidden md:block">
              <p className="font-heading font-bold text-primary text-lg">"We don't just fix pipes, we build trust."</p>
              <p className="text-gray-500 text-sm mt-2">— Founder</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
