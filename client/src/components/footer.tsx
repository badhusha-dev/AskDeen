import { motion } from "framer-motion";
import { Link } from "wouter";
import { Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import Logo from "./logo";

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8"
        >
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <Logo size="md" variant="light" />
              <span className="text-2xl font-bold">AskDeen</span>
            </div>
            <p className="text-background/70 leading-relaxed mb-6" data-testid="text-footer-description">
              Your trusted AI companion for Islamic guidance. Providing educational Islamic perspectives 
              with authentic sources and scholarly oversight.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-social-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-background/70 hover:text-background transition-colors"
                data-testid="link-social-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="button-footer-about"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("features")}
                  className="text-background/70 hover:text-background transition-colors"
                  data-testid="button-footer-features"
                >
                  Features
                </button>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Contact</a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Support</a>
              </li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Cookie Policy</a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors">Disclaimer</a>
              </li>
            </ul>
          </div>
        </motion.div>
        
        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-background/70" data-testid="text-footer-copyright">
            © 2025 AskDeen. All rights reserved. • Made with ❤️ for the Muslim community
          </p>
        </div>
      </div>
    </footer>
  );
}
