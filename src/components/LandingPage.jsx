
import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function LandingPage() {
  const { scrollY } = useScroll();
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrollVisible, setIsScrollVisible] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.onChange((latest) => {
      setScrollPosition(latest);
      setIsScrollVisible(latest > 300);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsNavOpen(false);
    }
  };

  // Section fade-in and slide-up animation
  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
      repeatType: "loop",
    },
  };

  const pulseAnimation = {
    scale: [1, 1.03, 1],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
      repeatType: "loop",
    },
  };

  // Parallax effect for background - optimized for performance
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 150]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="bg-black text-white font-montserrat overflow-hidden">
      {/* Navbar */}
      <motion.nav 
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className="fixed top-0 left-0 right-0 bg-black/98 border-b border-neutral-800 z-50"
        style={{ backdropFilter: "blur(4px)" }}
      >
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff7b00] to-orange-400 cursor-pointer"
            onClick={() => scrollToTop()}
          >
            VyomGarud
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <motion.button
              whileHover={{ color: "#ff7b00", scale: 1.05 }}
              onClick={() => scrollToSection("about")}
              className="text-gray-300 hover:text-[#ff7b00] transition-colors duration-300"
            >
              About
            </motion.button>
            <motion.button
              whileHover={{ color: "#ff7b00", scale: 1.05 }}
              onClick={() => scrollToSection("capabilities")}
              className="text-gray-300 hover:text-[#ff7b00] transition-colors duration-300"
            >
              Capabilities
            </motion.button>
            <motion.button
              whileHover={{ color: "#ff7b00", scale: 1.05 }}
              onClick={() => scrollToSection("contact")}
              className="text-gray-300 hover:text-[#ff7b00] transition-colors duration-300"
            >
              Contact
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 bg-[#ff7b00] text-black font-semibold rounded-lg hover:bg-orange-500 transition-colors duration-300"
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="md:hidden text-[#ff7b00] text-2xl focus:outline-none"
          >
            {isNavOpen ? "✕" : "☰"}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isNavOpen ? 1 : 0, height: isNavOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-black/90 border-t border-neutral-800"
        >
          <div className="px-8 py-4 flex flex-col gap-4">
            <motion.button
              whileHover={{ x: 10, color: "#ff7b00" }}
              onClick={() => scrollToSection("about")}
              className="text-gray-300 hover:text-[#ff7b00] text-left transition-colors duration-300"
            >
              About Us
            </motion.button>
            <motion.button
              whileHover={{ x: 10, color: "#ff7b00" }}
              onClick={() => scrollToSection("capabilities")}
              className="text-gray-300 hover:text-[#ff7b00] text-left transition-colors duration-300"
            >
              Capabilities
            </motion.button>
            <motion.button
              whileHover={{ x: 10, color: "#ff7b00" }}
              onClick={() => scrollToSection("contact")}
              className="text-gray-300 hover:text-[#ff7b00] text-left transition-colors duration-300"
            >
              Contact Us
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 bg-[#ff7b00] text-black font-semibold rounded-lg hover:bg-orange-500 transition-colors w-full"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isScrollVisible ? 1 : 0, y: isScrollVisible ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.15, y: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-40 p-3 bg-[#ff7b00] text-black rounded-full shadow-lg shadow-[#ff7b00]/50 hover:bg-orange-500 transition-all duration-300 cursor-pointer"
        disabled={!isScrollVisible}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7-7m0 0L5 14m7-7v12"
          />
        </svg>
      </motion.button>

      <section className="min-h-screen flex flex-col justify-center items-center px-8 text-center bg-cover bg-center bg-no-repeat relative" style={{backgroundImage:"url('https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=1650&q=80')", backgroundAttachment: "fixed"}}>
        <motion.div 
          className="absolute inset-0 bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.5 }}
          style={{ y: parallaxY }}
        />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 max-w-3xl">
          <motion.h1 animate={floatingAnimation} className="text-5xl md:text-7xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#ff7b00] via-orange-400 to-[#ff7b00]">VyomGarud</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-4 text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto">Precision-engineered UAV systems built for reliability, autonomy, and mission success.</motion.p>
          <motion.button animate={pulseAnimation} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="mt-8 px-8 py-3 bg-[#ff7b00] text-black font-semibold rounded-xl hover:bg-orange-500 transition-all duration-300 shadow-lg shadow-[#ff7b00]/50">
            Explore Capabilities
          </motion.button>
        </motion.div>
      </section>

      <motion.section 
        id="about" 
        className="py-20 px-8 max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-center mb-6 relative inline-block w-full">
          <span className="relative">
            About Us
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff7b00] to-transparent origin-left" />
          </span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-gray-300 text-lg text-center max-w-3xl mx-auto mt-8">VyomGarud designs and builds advanced UAV and drone systems with a focus on military-grade durability, autonomous intelligence, and real-world performance.</motion.p>
      </motion.section>

      <motion.section 
        id="capabilities" 
        className="py-20 px-8 bg-neutral-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-center mb-12 relative inline-block w-full">
          <span className="relative">
            Capabilities
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff7b00] to-transparent origin-left" />
          </span>
        </motion.h2>
        <motion.div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {[
            { title: "Surveillance UAVs", desc: "Long-endurance drones equipped with advanced optics for real-time intelligence." },
            { title: "Autonomous Navigation", desc: "AI-driven systems enabling obstacle avoidance and mission autonomy." },
            { title: "Payload Delivery", desc: "High-precision delivery drones designed for logistics and defense." },
          ].map((card, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants} 
              whileHover={{ y: -8, scale: 1.02 }} 
              transition={{ duration: 0.2 }}
              className="p-6 bg-black rounded-2xl shadow-lg border border-neutral-700 hover:border-[#ff7b00] hover:shadow-[0_10px_30px_rgba(255,123,0,0.2)] transition-all duration-300 cursor-pointer group"
            >
              <motion.div className="relative overflow-hidden mb-3">
                <motion.h3 className="text-2xl font-semibold mb-3 text-[#ff7b00]">{card.title}</motion.h3>
                <motion.div className="absolute inset-0 bg-gradient-to-r from-[#ff7b00] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.div>
              <motion.p initial={{ opacity: 0.8 }} whileHover={{ opacity: 1 }} className="text-gray-300 group-hover:text-white transition-colors duration-300">{card.desc}</motion.p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section 
        className="py-20 px-8 max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-center mb-12 relative inline-block w-full">
          <span className="relative">
            Why VyomGarud?
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff7b00] to-transparent origin-left" />
          </span>
        </motion.h2>
        <motion.div className="grid md:grid-cols-3 gap-12 text-center" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {["Military-grade reliability", "AI-powered autonomous systems", "Precision engineering for mission success"].map((t, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants} 
              whileHover={{ scale: 1.02, y: -8 }} 
              transition={{ duration: 0.2 }}
              className="text-lg text-gray-300 p-6 rounded-xl border border-neutral-700 hover:border-[#ff7b00] hover:bg-neutral-900/50 transition-all duration-300 group"
            >
              <motion.span 
                className="inline-block text-3xl font-bold text-[#ff7b00] mb-3"
                whileHover={{ scale: 1.1, rotate: 180 }}
                transition={{ duration: 0.25 }}
              >
                {i + 1}
              </motion.span>
              <p className="group-hover:text-white transition-colors duration-300">{t}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.footer 
        id="contact"
        className="bg-neutral-950 py-16 px-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-3xl font-bold mb-6 relative inline-block w-full">
          <span className="relative">
            Contact Us
            <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff7b00] to-transparent origin-left" />
          </span>
        </motion.h2>
        <motion.form 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }} 
          className="max-w-md mx-auto flex flex-col gap-4 mt-8"
        >
          <motion.input 
            whileFocus={{ scale: 1.05, borderColor: "#ff7b00", boxShadow: "0 0 20px rgba(255, 123, 0, 0.3)" }} 
            type="text" 
            placeholder="Your Name" 
            className="p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:outline-none transition-all duration-300" 
          />
          <motion.input 
            whileFocus={{ scale: 1.05, borderColor: "#ff7b00", boxShadow: "0 0 20px rgba(255, 123, 0, 0.3)" }} 
            type="email" 
            placeholder="Email Address" 
            className="p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:outline-none transition-all duration-300" 
          />
          <motion.textarea 
            whileFocus={{ scale: 1.05, borderColor: "#ff7b00", boxShadow: "0 0 20px rgba(255, 123, 0, 0.3)" }} 
            rows="4" 
            placeholder="Message" 
            className="p-3 rounded-md bg-neutral-800 border border-neutral-700 focus:outline-none transition-all duration-300"
          />
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 123, 0, 0.4)" }} 
            whileTap={{ scale: 0.95 }} 
            className="px-6 py-3 bg-[#ff7b00] text-black font-semibold rounded-xl hover:bg-orange-500 transition duration-300"
          >
            Send Message
          </motion.button>
        </motion.form>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-gray-600 text-sm mt-8">© 2025 VyomGarud. All rights reserved.</motion.p>
      </motion.footer>
    </div>
  );
}
