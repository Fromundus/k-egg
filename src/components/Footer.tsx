import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from "lucide-react";
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-cafe-brown text-white">
      {/* Newsletter Section */}
      {/* <div className="cream-gradient py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-fredoka font-bold text-cafe-brown">
                Stay in the Loop! 🥚✨
              </h3>
              <p className="text-cafe-brown/80">
                Get the latest updates on new menu items, special offers, and breakfast tips!
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email"
                className="flex-1 border-breakfast-orange/30 focus:border-breakfast-orange"
              />
              <Button className="breakfast-gradient text-white border-0 kawaii-hover">
                Subscribe
                <Mail className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-xs text-cafe-brown/60">
              No spam, just delicious updates! Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div> */}

      {/* Main Footer */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="rounded-full flex items-center justify-center shadow-soft">
                  <img className="w-20" src={logo} alt="" />
                </div>
              </div>
              
              <p className="text-white/80 text-sm">
                Cracking into deliciousness since 2025! We're passionate about serving 
                fresh, high-quality dishes.
              </p>
              
              <div className="flex space-x-3">
                <Button variant="ghost" size="icon" className="text-white/80 hover:text-egg-yolk hover:bg-white/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white/80 hover:text-egg-yolk hover:bg-white/10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white/80 hover:text-egg-yolk hover:bg-white/10">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-fredoka font-semibold text-lg text-egg-yolk">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Home</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Menu</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">About Us</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Contact</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Order Tracking</a></li>
              </ul>
            </div>

            {/* Menu Categories */}
            <div className="space-y-4">
              <h4 className="font-fredoka font-semibold text-lg text-egg-yolk">Our Menu</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">🌭 Corndog</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">🥪 Sandwich</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">🍚 Rice Bowl</a></li>
                <li><a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">🍟 Fries</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-fredoka font-semibold text-lg text-egg-yolk">Get in Touch</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-egg-yolk mt-0.5 flex-shrink-0" />
                  <span className="text-white/80">San Nicolas, Panganiban, Catanduanes</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-egg-yolk flex-shrink-0" />
                  <span className="text-white/80">09123456789</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-egg-yolk flex-shrink-0" />
                  <span className="text-white/80">hello@kegg.com</span>
                </div>
              </div>
              
              <div className="bg-white/10 rounded-lg p-3 space-y-1">
                <div className="font-medium text-egg-yolk text-sm">Operating Hours</div>
                <div className="text-xs text-white/80">
                  <div>Mon-Fri: 6:00 AM - 11:00 PM</div>
                  <div>Sat-Sun: 7:00 AM - 12:00 AM</div>
                  <div className="text-egg-yolk">🎉 24/7 Delivery Available!</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="flex items-center space-x-1 text-sm text-white/80">
              <span>© 2025 K-Egg. Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />.
              {/* <span>for breakfast lovers everywhere</span> */}
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Terms of Service</a>
              <a href="#" className="text-white/80 hover:text-egg-yolk transition-colors">Nutrition Info</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;