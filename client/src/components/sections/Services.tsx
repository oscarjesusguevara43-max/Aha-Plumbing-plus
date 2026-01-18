import { Wrench, Droplets, Flame, ShowerHead, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    icon: Droplets,
    title: "Leak Repairs",
    description: "Expert detection and repair of hidden leaks to prevent water damage in your home."
  },
  {
    icon: Flame,
    title: "Water Heaters",
    description: "Installation and maintenance of tankless and traditional water heater systems."
  },
  {
    icon: Wrench,
    title: "Drain Cleaning",
    description: "Professional unclogging services for sinks, showers, and main sewer lines."
  },
  {
    icon: ShowerHead,
    title: "Furnace & Boiler",
    description: "Comprehensive heating services to keep your home warm during the winter."
  },
  {
    icon: AlertCircle,
    title: "Emergency Plumbing",
    description: "24/7 rapid response for burst pipes, sewage backups, and critical failures."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-destructive font-bold uppercase tracking-wider mb-2 text-sm">Our Expertise</h4>
          <h2 className="text-4xl font-heading font-bold text-primary mb-4">Professional Services</h2>
          <p className="text-gray-600 text-lg">We offer a full range of plumbing and heating solutions for residential and commercial properties.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-shadow duration-300 group bg-white overflow-hidden">
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="ghost" 
                    className="p-0 text-destructive hover:text-destructive/80 hover:bg-transparent font-semibold group-hover:translate-x-1 transition-transform"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
