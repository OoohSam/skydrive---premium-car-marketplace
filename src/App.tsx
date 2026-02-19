/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car as CarIcon, 
  Search, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Fuel, 
  Gauge, 
  Settings2,
  ArrowRight,
  Filter,
  Star,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cars, type Car } from './data/cars';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => { 
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-sky-500 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <CarIcon className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "text-2xl font-display font-bold tracking-tight transition-colors",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            Sky<span className="text-sky-500">Drive</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Inventory', 'About', 'Services', 'Contact'].map((item) => (
            <Link 
              key={item} 
              to={`/${item.toLowerCase()}`}
              className={cn(
                "text-sm font-medium hover:text-sky-500 transition-colors",
                isScrolled ? "text-slate-600" : "text-white/90"
              )}
            >
              {item}
            </Link>
          ))}
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            <MessageCircle size={18} />
            Inquire Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-sky-500"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {['Inventory', 'About', 'Services', 'Contact'].map((item) => (
              <Link 
                key={item} 
                to={`/${item.toLowerCase()}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-700 hover:text-sky-500"
              >
                {item}
              </Link>
            ))}
            <a 
              href="https://wa.me/1234567890" 
              className="bg-sky-500 text-white p-4 rounded-xl text-center font-bold flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CarCard = ({ car }: { car: Car }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
    >
      <Link to={`/car/${car.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={car.image} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-sky-600 shadow-sm">
          {car.year}
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900">{car.make} {car.model}</h3>
            <p className="text-slate-500 text-sm">{car.transmission} • {car.fuelType}</p>
          </div>
          <p className="text-xl font-bold text-sky-600">Ksh {car.price.toLocaleString()}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-600">
            <Gauge size={16} className="text-sky-400" />
            <span className="text-xs font-medium">{car.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Fuel size={16} className="text-sky-400" />
            <span className="text-xs font-medium">{car.fuelType}</span>
          </div>
        </div>

        <Link 
          to={`/car/${car.id}`}
          className="w-full bg-slate-50 hover:bg-sky-500 hover:text-white text-slate-900 py-3 rounded-2xl font-semibold transition-colors flex items-center justify-center gap-2 group/btn"
        >
          View Details
          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

const WhatsAppFloat = () => (
  <a 
    href="https://wa.me/+254701121054" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center group"
  >
    <MessageCircle size={32} />
    <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
      Chat with us on WhatsApp
    </span>
  </a>
);

// --- Pages ---

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredCars = cars.filter(car => {
    const matchesSearch = (car.make + car.model).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || car.fuelType === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://cdn.standardmedia.co.ke/images/wysiwyg/images/0ythXt4lIo03Cfly4NKS4DTqxJWtoOd3r2SVWKXS.jpg" 
            className="w-full h-full object-cover scale-105"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-sky-500/20 backdrop-blur-md border border-sky-500/30 text-sky-300 px-4 py-2 rounded-full text-sm font-bold mb-6 tracking-widest uppercase">
              Premium Selection 2024
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-8 tracking-tight leading-[0.9]">
              Drive Your <span className="text-sky-400">Dream</span> <br className="hidden md:block" /> Experience Luxury.
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-medium">
              Discover the finest collection of premium vehicles curated for those who demand excellence in every mile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-sky-500/25">
                Explore Inventory
              </button>
              <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all">
                Our Services
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <ArrowRight size={32} className="rotate-90" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "Certified Quality", desc: "Every vehicle undergoes a rigorous 150-point inspection by our master technicians." },
              { icon: Clock, title: "Fast Financing", desc: "Get approved in minutes with our network of premium lending partners." },
              { icon: Star, title: "VIP Experience", desc: "Personalized concierge service from test drive to final delivery at your doorstep." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="bg-sky-50 p-6 rounded-3xl mb-6 group-hover:bg-sky-500 transition-colors">
                  <feature.icon className="text-sky-500 w-10 h-10 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inventory Section */}
      <section id="inventory" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Featured Inventory</h2>
              <p className="text-slate-500 max-w-xl">Browse our hand-picked selection of the world's most desirable vehicles, available for immediate delivery.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search model..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                />
              </div>
              <div className="relative sm:w-48">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No cars found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="bg-sky-500 p-2 rounded-xl">
                  <CarIcon className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-display font-bold tracking-tight">
                  Sky<span className="text-sky-500">Drive</span>
                </span>
              </Link>
              <p className="text-slate-400 max-w-sm mb-8">
                The premier destination for luxury and performance vehicles. We provide an unmatched buying experience for the world's most discerning drivers.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholder */}
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-sky-500 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-white/50 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><Link to="/inventory" className="hover:text-sky-400 transition-colors">Inventory</Link></li>
                <li><Link to="/about" className="hover:text-sky-400 transition-colors">About Us</Link></li>
                <li><Link to="/services" className="hover:text-sky-400 transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-sky-400 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-sky-500" />
                  +254 (0701) 121-054
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-sky-500" />
                  WhatsApp: +254 (0701) 121-054
                </li>
                <li className="flex items-center gap-3">
                  <Settings2 size={18} className="text-sky-500" />
                Kiambu Road, Kenya
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 text-center text-slate-500 text-sm">
            <p>© 2024 SkyDrive P. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const CarDetailPage = () => {
  const { id } = useParams();
  const car = cars.find(c => c.id === id);
  const navigate = useNavigate();

  if (!car) return <div>Car not found</div>;

  const whatsappLink = `https://wa.me/1234567890?text=Hi, I'm interested in the ${car.year} ${car.make} ${car.model} priced at $${car.price.toLocaleString()}. Is it still available?`;

  return (
    <div className="pt-24 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-sky-500 mb-8 font-medium transition-colors"
        >
          <ArrowRight size={20} className="rotate-180" />
          Back to Inventory
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src={car.image} 
                alt={car.model} 
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-square bg-slate-200">
                  <img 
                    src={`https://picsum.photos/seed/car-${car.id}-${i}/400/400`} 
                    alt="Gallery" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-2 block">{car.year} Model</span>
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900">{car.make} {car.model}</h1>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-sky-600">${car.price.toLocaleString()}</p>
                  <p className="text-slate-400 text-sm">Excl. taxes & fees</p>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed mb-10 text-lg">
                {car.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                {[
                  { label: 'Transmission', value: car.transmission, icon: Settings2 },
                  { label: 'Fuel Type', value: car.fuelType, icon: Fuel },
                  { label: 'Mileage', value: `${car.mileage.toLocaleString()} km`, icon: Gauge },
                  { label: 'Year', value: car.year, icon: Clock }
                ].map((spec, i) => (
                  <div key={i} className="bg-slate-50 p-4 rounded-2xl">
                    <spec.icon size={20} className="text-sky-500 mb-2" />
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{spec.label}</p>
                    <p className="text-slate-900 font-bold">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#1eb956] text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-500/20"
                >
                  <MessageCircle size={24} />
                  Inquire via WhatsApp
                </a>
                <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all">
                  <Phone size={24} />
                  Call Dealer
                </button>
              </div>
            </div>

            <div className="mt-8 bg-sky-50 border border-sky-100 rounded-3xl p-6 flex items-center gap-4">
              <div className="bg-sky-500 p-3 rounded-2xl">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">SkyDrive Certified</h4>
                <p className="text-sm text-slate-600">This vehicle includes a 12-month premium warranty and 24/7 roadside assistance.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/car/:id" element={<CarDetailPage />} />
        {/* Placeholder for other routes */}
        <Route path="*" element={<HomePage />} />
      </Routes>
      <WhatsAppFloat />
    </Router>
  );
}
