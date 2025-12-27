import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Zap, BadgeCheck, Users, Settings, Phone, MapPin, Mail, Bus, Factory, Cpu } from "lucide-react";
import heroImage from "../images/hero.jpg";
import evServiceImg from "../images/ev_service.png";
import contractServiceImg from "../images/contract_service.png";
import rdServiceImg from "../images/rd_service.png";
import techDrivelineImg from "../images/tech_driveline.png";
import techBatteryImg from "../images/tech_battery.png";
import techAdasImg from "../images/tech_adas.png";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import AboutPage from "./AboutPage";
function App() {
  return (
    <div className="font-sans antialiased text-secondary overflow-x-hidden">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <EVTechFocus />
      <WhyPartnerWithUs />
      <OurCapabilities />
    </>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinks = [
    { name: "Home", href: isHome ? "#home" : "/", isLink: !isHome },
    { name: "About", href: "/about", isLink: true },
    { name: "Capabilities", href: isHome ? "#capabilities" : "/#capabilities", isLink: false },
    { name: "Contact", href: isHome ? "#contact" : "/#contact", isLink: false },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-bold tracking-tighter ${scrolled ? "text-primary" : "text-white"}`}>
          Vehixz<span className={scrolled ? "text-secondary" : "text-white"}>EV</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.isLink ? (
                <Link
                  to={link.href}
                  className={`text-lg font-medium transition-colors hover:text-accent ${scrolled ? "text-secondary" : "text-white"
                    }`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className={`text-lg font-medium transition-colors hover:text-accent ${scrolled ? "text-secondary" : "text-white"
                    }`}
                >
                  {link.name}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={scrolled ? "text-secondary" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-secondary" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-lg overflow-hidden"
          >
            <ul className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.isLink ? (
                    <Link
                      to={link.href}
                      className="block text-lg font-medium text-secondary hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="block text-lg font-medium text-secondary hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          The Future of <span className="text-primary">Electric Mobility</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-200 mb-10 font-light"
        >
          Leading bus manufacturing & EV innovation right here in Karnataka.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="/about"
            className="inline-flex items-center px-8 py-4 bg-primary text-white text-lg font-semibold rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-105 active:scale-95 group"
          >
            Get Started
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  const cards = [
    { title: "Manufacturing Leaders", desc: "Leading bus manufacturing & EV innovation company.", icon: <BadgeCheck className="w-10 h-10 text-primary" /> },
    { title: "Based in India", desc: "Proudly operating from the heart of Karnataka.", icon: <MapPin className="w-10 h-10 text-primary" /> },
    { title: "13+ Years Experience", desc: "Over a decade of excellence in bus manufacturing.", icon: <Users className="w-10 h-10 text-primary" /> },
    { title: "Technical Expertise", desc: "Expertise in R&D, technical design, and custom projects.", icon: <Settings className="w-10 h-10 text-primary" /> },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-secondary mb-4">About Vehixz EV</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We are dedicated to revolutionizing transportation through sustainable and innovative electric vehicle solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-light p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center group"
            >
              <div className="bg-white p-4 rounded-full shadow-md mb-6 group-hover:bg-primary/10 transition-colors">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{card.title}</h3>
              <p className="text-gray-600">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "EV Bus Manufacturing",
      desc: "State-of-the-art electric bus manufacturing with a focus on sustainability, safety, and performance.",
      icon: <Bus className="w-12 h-12 text-white" />,
      color: "from-green-400/90 to-green-600/90",
      image: evServiceImg
    },
    {
      title: "Contract Manufacturing",
      desc: "Flexible and scalable manufacturing solutions tailored to meet global standards and client needs.",
      icon: <Factory className="w-12 h-12 text-white" />,
      color: "from-blue-400/90 to-blue-600/90",
      image: contractServiceImg
    },
    {
      title: "R&D Excellence",
      desc: "Cutting-edge Research & Development facility driving innovation in EV technology and vehicle design.",
      icon: <Cpu className="w-12 h-12 text-white" />,
      color: "from-purple-400/90 to-purple-600/90",
      image: rdServiceImg
    }
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-secondary mb-4 underline decoration-primary underline-offset-8">Our Services</h2>
          <p className="mt-8 text-gray-600 max-w-2xl mx-auto text-lg">
            Delivering excellence through innovation and precision engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 50 }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden group border border-gray-100 flex flex-col h-full"
            >
              {/* Image Header with Overlay */}
              <div className="h-64 relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-40 group-hover:opacity-20 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl"
                  >
                    {service.icon}
                  </motion.div>
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow items-center text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-grow">{service.desc}</p>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#contact"
                  className="inline-flex items-center text-primary font-bold text-lg hover:text-green-700 transition-colors"
                >
                  Get Started <ChevronRight className="ml-2 w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyPartnerWithUs() {
  const reasons = [
    { title: "Engineering Synergy", desc: "Seamless integration of strong engineering and manufacturing processes." },
    { title: "Flexible Models", desc: "Adaptable contract manufacturing models to suit your specific needs." },
    { title: "Proven Track Record", desc: "Consistency and reliability demonstrated through years of delivery." },
    { title: "End-to-End Handling", desc: "Comprehensive project management from concept to completion." },
  ];

  return (
    <section id="why-partner" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-secondary mb-4">Why Partner With Us?</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-md border-l-4 border-primary hover:border-l-8 transition-all"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">{reason.title}</h3>
              <p className="text-gray-600">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EVTechFocus() {
  const techPoints = [
    {
      title: "Driveline Integration",
      points: ["High-Efficiency Motors", "Precision Transmission", "Chassis Optimization"],
      image: techDrivelineImg,
      icon: <Cpu className="w-8 h-8 text-primary" />,
      delay: 0.1
    },
    {
      title: "Battery & Thermal",
      points: ["Advanced Thermal Management", "Multi-layer Safety Casing", "Smart Battery Controls"],
      image: techBatteryImg,
      icon: <Zap className="w-8 h-8 text-primary" />,
      delay: 0.2
    },
    {
      title: "Vision & ADAS",
      points: ["GPS & 3D Surround View", "Camera System Integration", "ADAS Level-2 Readiness"],
      image: techAdasImg,
      icon: <Settings className="w-8 h-8 text-primary" />,
      delay: 0.3
    },
    {
      title: "Smart Monitoring",
      points: ["Parent Real-time Tracking", "Arrival Notifications", "Live Video Feedback"],
      image: techDrivelineImg,
      icon: <Users className="w-8 h-8 text-primary" />,
      delay: 0.4
    }
  ];

  return (
    <section id="tech-focus" className="relative py-24 bg-dark text-white overflow-hidden">

      <div className="absolute inset-0 z-0">
        <img
          src={techAdasImg}
          alt="Tech background"
          className="w-full h-full object-cover opacity-20 scale-110 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary font-bold tracking-widest uppercase mb-4 block">Innovation at Core</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">EV Technology Focus</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8" />
          <p className="max-w-3xl mx-auto text-gray-400 text-lg">
            Pushing the boundaries of electric transit with state-of-the-art engineering and safety systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {techPoints.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: tech.delay, duration: 0.8 }}
              className="bg-secondary/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 group flex flex-col md:flex-row h-full"
            >
              <div className="w-full md:w-1/2 relative min-h-[300px]">
                {tech.image ? (
                  <img
                    src={tech.image}
                    alt={tech.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center">
                    <div className="text-primary/20 text-9xl font-bold">TECH</div>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              </div>

              <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                <div className="mb-4 flex items-center space-x-4">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10 group-hover:border-primary/50 transition-colors">
                    {tech.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{tech.title}</h3>
                </div>
                <ul className="space-y-4 pt-4">
                  {tech.points.map((point, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OurCapabilities() {
  const itemsLeft = [
    "EV School Bus Development",
    "Sleeper & Seater Bus Design",
    "Lab Testing Vehicles",
  ];
  const itemsRight = [
    "Cancer Screening Vans",
    "Double Decker Theme Buses",
    "Over 1000+ Buses Delivered",
  ];

  const ListItem = ({ text }) => (
    <motion.div
      whileHover={{ x: 10 }}
      className="flex items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 mb-4"
    >
      <div className="bg-green-100 p-2 rounded-full mr-4">
        <Zap className="w-5 h-5 text-primary" />
      </div>
      <span className="text-lg font-medium text-gray-700">{text}</span>
    </motion.div>
  );

  return (
    <section id="capabilities" className="py-24 bg-primary/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-secondary mb-4">Our Capabilities</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-4 text-gray-600">From concept to delivery, we build it all.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {itemsLeft.map((item, i) => <ListItem key={i} text={item} />)}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {itemsRight.map((item, i) => <ListItem key={i} text={item} />)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-bold text-primary mb-6">Vehixz EV</h3>
          <p className="text-gray-400 leading-relaxed">
            Leading bus manufacturing & EV innovation company based in Karnataka, India.
            Driving the future of sustainable transport.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-gray-400">
            {["EV School Bus Development", "Sleeper & Seater Bus Design", "Lab Testing Vehicles", "Custom Projects"].map((item) => (
              <li key={item}>
                <a href="#capabilities" className="hover:text-primary transition-colors flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2" /> {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-6">About</h4>
          <p className="text-gray-400 leading-relaxed">
            With 13+ years of experience in bus manufacturing, we specialize in R&D,
            technical design, and EV innovations.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-6">Contact</h4>
          <div className="space-y-4 text-gray-400">
            <p className="flex items-start">
              <MapPin className="w-5 h-5 mr-3 mt-1 text-primary shrink-0" />
              <span>Karoshi, Belagavi, Karnataka, India</span>
            </p>
            <p className="flex items-center">
              <Mail className="w-5 h-5 mr-3 text-primary shrink-0" />
              <a href="mailto:info@vehixz.com" className="hover:text-white transition-colors">info@vehixz.com</a>
            </p>
            <p className="flex items-center">
              <Phone className="w-5 h-5 mr-3 text-primary shrink-0" />
              <span>+91-XXXX-XXXXXX</span>
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-8 border-t border-gray-800 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Vehixz EV. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;
