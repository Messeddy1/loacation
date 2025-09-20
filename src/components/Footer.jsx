import { Link } from "react-router-dom";
import { FaCar, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FaCar className="h-8 w-8" />
              <span className="font-playfair text-xl font-bold">RentWheels</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted partner for premium vehicle rentals. Experience comfort, reliability, and exceptional
              service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors">
                <FaFacebookF className="h-5 w-5 cursor-pointer" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <FaTwitter className="h-5 w-5 cursor-pointer" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <FaInstagram className="h-5 w-5 cursor-pointer" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/vehicles" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Browse Vehicles
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-primary-foreground/80">Economy Cars</li>
              <li className="text-primary-foreground/80">Luxury Vehicles</li>
              <li className="text-primary-foreground/80">SUVs & Trucks</li>
              <li className="text-primary-foreground/80">Long-term Rentals</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <FaPhone className="h-4 w-4" />
                <span className="text-primary-foreground/80">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaEnvelope className="h-4 w-4" />
                <span className="text-primary-foreground/80">info@rentwheels.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="h-4 w-4" />
                <span className="text-primary-foreground/80">123 Main St, City, State 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">© 2024 RentWheels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
