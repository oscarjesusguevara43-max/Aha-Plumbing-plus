import { Facebook, Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-white/10 p-2 rounded-sm">
                <span className="text-white font-heading font-bold text-xl leading-none">Aha</span>
              </div>
              <span className="font-heading font-bold text-xl">
                Plumbing & Heating
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Serving Surrey and the Lower Mainland with integrity, quality, and fair pricing. Your trusted local plumbing experts.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-destructive transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-destructive transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              {/* WhatsApp icon placeholder since lucide doesn't have it standard usually, using Phone for now or custom svg */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-destructive transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#gallery" className="text-gray-300 hover:text-white transition-colors">Project Gallery</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Request a Quote</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-destructive mt-1 shrink-0" />
                <span className="text-gray-300">6330 134a St, Surrey,<br />BC V3W, Canada</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-destructive shrink-0" />
                <a href="tel:+16045557890" className="text-gray-300 hover:text-white transition-colors">+1 (604) 555-7890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-destructive shrink-0" />
                <a href="mailto:info@ahaplumbing.ca" className="text-gray-300 hover:text-white transition-colors">info@ahaplumbing.ca</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-destructive mt-1 shrink-0" />
                <span className="text-gray-300">Mon–Sat: 8am–6pm<br /><span className="text-white font-medium">24/7 Emergency Service</span></span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Newsletter</h3>
            <p className="text-gray-300 mb-4 text-sm">Subscribe to get tips and special offers.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
              />
              <button className="w-full bg-destructive text-white font-bold py-3 rounded hover:bg-destructive/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Aha Plumbing & Heating Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
             <span>Accepted Payment Methods:</span>
             <div className="flex items-center gap-3 bg-white/5 px-3 py-1 rounded">
               <span className="font-medium text-white">Visa • MasterCard • Interac</span>
               <div className="w-px h-4 bg-white/20" />
               <span className="text-xs bg-destructive text-white px-2 py-0.5 rounded font-bold animate-pulse">Pay Bill Online</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
