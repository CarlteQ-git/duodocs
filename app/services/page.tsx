"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  Building2,
  Sprout,
  Droplets,
  Wrench,
  Fish,
  GraduationCap,
  ShieldCheck,
  Waves,
  Store,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

const allServices = [
  {
    id: "pond-construction",
    icon: Building2,
    title: "Fish Pond Construction",
    shortDesc: "Expert pond construction services",
    fullDesc: "We specialize in constructing all types of fish ponds including earthen ponds, concrete ponds, lined ponds, circular tanks, and raised fish ponds. Our expert team handles everything from site assessment to final construction.",
    features: [
      "Earthen fish ponds",
      "Concrete fish ponds",
      "HDPE lined ponds",
      "Circular fish tanks",
      "Water inlet/outlet systems",
      "Drainage system installation",
    ],
    image: "https://images.pexels.com/photos/2131967/pexels-photo-2131967.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "greenhouse",
    icon: Sprout,
    title: "Greenhouse Construction",
    shortDesc: "Modern greenhouse setups",
    fullDesc: "Our greenhouse construction services provide controlled environment agriculture solutions perfect for aquaponics systems and integrated farming. We build durable, efficient greenhouses suited to Kenya's climate.",
    features: [
      "Aquaponics system integration",
      "Climate control systems",
      "Irrigation integration",
      "Ventilation systems",
      "UV-resistant covering",
      "Custom sizes available",
    ],
    image: "https://images.pexels.com/photos/3696395/pexels-photo-3696395.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "drip-line",
    icon: Droplets,
    title: "Drip Line Installation",
    shortDesc: "Efficient irrigation systems",
    fullDesc: "Professional drip line installation for optimal water distribution in your farm. Our systems ensure efficient water usage, reduce waste, and improve crop yields through precision irrigation.",
    features: [
      "Precision water delivery",
      "Water-efficient systems",
      "Automated irrigation",
      "Timer systems",
      "Fertigation capability",
      "Maintenance support",
    ],
    image: "https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "plumbing",
    icon: Wrench,
    title: "Water Farm Plumbing",
    shortDesc: "Complete plumbing solutions",
    fullDesc: "Comprehensive plumbing services for fish farms including water circulation systems, filtration setups, aeration systems, and drainage solutions. We ensure reliable water management for your aquaculture operations.",
    features: [
      "Water circulation systems",
      "Filtration installation",
      "Aeration systems",
      "Drainage solutions",
      "Pipe fitting & repairs",
      "Water storage tanks",
    ],
    image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "fingerlings",
    icon: Fish,
    title: "Fingerlings & Fish Feeds",
    shortDesc: "Quality fingerlings and feeds",
    fullDesc: "We supply high-quality tilapia and catfish fingerlings bred according to the highest standards. Our premium fish feeds are formulated for optimal growth, health, and productivity.",
    features: [
      "Tilapia fingerlings",
      "Catfish fingerlings",
      "Starter feeds",
      "Grower feeds",
      "Finisher feeds",
      "Fish supplements",
    ],
    image: "https://images.pexels.com/photos/2131828/pexels-photo-2131828.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "Fish Farming Training",
    shortDesc: "Comprehensive training programs",
    fullDesc: "Professional fish farming training programs covering all aspects of aquaculture. Perfect for beginners, commercial farmers, and institutions looking to start or improve their fish farming operations.",
    features: [
      "Pond management",
      "Fish breeding",
      "Feeding techniques",
      "Water quality management",
      "Disease prevention",
      "Business management",
    ],
    image: "https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "consultancy",
    icon: ShieldCheck,
    title: "Aquaculture Consultancy",
    shortDesc: "Expert guidance and planning",
    fullDesc: "Get professional advice on fish farm setup, commercial aquaculture planning, feasibility studies, and production management. We help you make informed decisions for profitable fish farming.",
    features: [
      "Fish farm setup",
      "Feasibility studies",
      "Production planning",
      "Water quality testing",
      "Farm expansion",
      "Profitability analysis",
    ],
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "equipment",
    icon: Waves,
    title: "Aquaculture Equipment",
    shortDesc: "Quality farming equipment",
    fullDesc: "Supply and installation of essential aquaculture equipment including hapa nets, harvesting nets, air blowers, aeration systems, and hatchery equipment for professional fish farming operations.",
    features: [
      "Hapa nets",
      "Harvesting nets",
      "Air blower machines",
      "Air stones & pipes",
      "Industrial basins",
      "Hatchery systems",
    ],
    image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "market-linkage",
    icon: Store,
    title: "Market Linkage",
    shortDesc: "Connect with fish buyers",
    fullDesc: "We help fish farmers connect with reliable markets including hotels, restaurants, fish distributors, and export partners. Let us help you sell your fish at competitive prices.",
    features: [
      "Local market access",
      "Hotel partnerships",
      "Restaurant connections",
      "Distributor networks",
      "Export opportunities",
      "Contract farming",
    ],
    image: "https://images.pexels.com/photos/3731256/pexels-photo-3731256.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function ServicesPage() {
  const headerRef = useRef(null);
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.1 });

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/2131967/pexels-photo-2131967.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Fish pond"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#1e1e6e]/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white text-center py-32" ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#00b4d8]/20 text-[#00b4d8] px-4 py-1 rounded-full text-sm font-medium mb-6">
              Timwa Fisheries
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <div className="w-20 h-1 bg-[#00b4d8] mx-auto mb-6" />
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Comprehensive aquaculture solutions from pond construction to market linkage. 
              Everything you need for successful fish farming.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <a href="#services-list" className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
              <span className="text-sm mb-2">Explore Services</span>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ChevronDown size={24} />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section id="services-list" className="py-24 bg-white" ref={servicesRef}>
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {allServices.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#00b4d8]/10 rounded-xl flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-[#00b4d8]" />
                    </div>
                    <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">
                      Service
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mb-4">
                    {service.title}
                  </h2>
                  <div className="w-16 h-1 bg-[#00b4d8] mb-6" />
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {service.fullDesc}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#00b4d8] rounded-full" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#1e1e6e] hover:bg-[#2a2a8a] text-white px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    Request a Quote
                    <ArrowRight size={18} />
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={600}
                      height={450}
                      className="w-full h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1e1e6e]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Contact us to discuss your specific requirements. We provide tailored 
            solutions for all aquaculture needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+254704460604"
              className="inline-flex items-center justify-center gap-2 bg-[#00b4d8] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0096c7] transition-colors text-lg"
            >
              Call +254 704 460604
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors text-lg"
            >
              Send a Message
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
