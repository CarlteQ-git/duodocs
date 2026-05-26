"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  Fish,
  Droplets,
  Users,
  Award,
  Building2,
  Sprout,
  Wrench,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Fish Pond Construction",
    description: "Expert construction of earthen, concrete, lined, and circular fish ponds for all scales.",
    link: "/services#pond-construction",
  },
  {
    icon: Sprout,
    title: "Greenhouse Construction",
    description: "Modern greenhouse setups for controlled environment agriculture and aquaponics systems.",
    link: "/services#greenhouse",
  },
  {
    icon: Droplets,
    title: "Drip Line Installation",
    description: "Efficient irrigation systems for optimal water distribution and farm productivity.",
    link: "/services#drip-line",
  },
  {
    icon: Wrench,
    title: "Water Farm Plumbing",
    description: "Complete plumbing solutions for fish farms, water circulation, and drainage systems.",
    link: "/services#plumbing",
  },
  {
    icon: Fish,
    title: "Fingerlings & Fish Feeds",
    description: "Quality tilapia and catfish fingerlings with premium fish feeds for optimal growth.",
    link: "/services#fingerlings",
  },
  {
    icon: GraduationCap,
    title: "Fish Farming Training",
    description: "Comprehensive training programs covering all aspects of modern fish farming.",
    link: "/services#training",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "1000+", label: "Happy Farmers" },
  { value: "24/7", label: "Support Available" },
];

export default function HeroSection() {
  const aboutRef = useRef(null);
  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.2 });
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });
  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 });

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/2131967/pexels-photo-2131967.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Fish pond aerial view"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#1e1e6e]/70" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-white text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <Image
                src="/images/timwa-logo-dark.jpeg"
                alt="Timwa Fisheries"
                width={150}
                height={150}
                className="mx-auto rounded-xl shadow-2xl"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            >
              Professional Aquaculture &{" "}
              <span className="text-[#00b4d8]">Fish Farming Solutions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto text-pretty"
            >
              From pond construction to complete aquaculture systems, we provide everything 
              you need for successful fish farming in Kenya.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-[#00b4d8] hover:bg-[#0096c7] text-white px-8 py-4 rounded-full font-semibold transition-colors text-lg"
              >
                Explore Services
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold transition-colors text-lg"
              >
                Get a Quote
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <a href="#about" className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
              <span className="text-sm mb-2">Scroll Down</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronDown size={24} />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white" ref={aboutRef}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
                Pioneering Sustainable Fish Farming in Kenya
              </h2>
              <div className="w-20 h-1 bg-[#00b4d8] mb-8" />
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Timwa Fisheries, founded by Martin Nguri, is a professional aquaculture company 
                dedicated to supporting sustainable fish farming through modern technologies, 
                quality supplies, and expert consultancy services.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We work with fish farmers, institutions, cooperatives, and commercial investors 
                across Kenya to improve fish production and profitability through our comprehensive 
                range of services and products.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#1e1e6e] font-semibold hover:text-[#00b4d8] transition-colors"
              >
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/2131828/pexels-photo-2131828.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Fish farming pond"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#1e1e6e] text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-[#00b4d8]">10+</div>
                <div className="text-sm">Years of Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50" ref={servicesRef}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
              Complete Aquaculture Solutions
            </h2>
            <p className="text-gray-600 text-lg">
              From pond construction to training, we provide all the services you need 
              to start and grow your fish farming business.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={service.link}>
                  <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-gray-100 group">
                    <div className="w-14 h-14 bg-[#00b4d8]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00b4d8] transition-colors">
                      <service.icon className="w-7 h-7 text-[#00b4d8] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1e1e6e] mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#1e1e6e] hover:bg-[#2a2a8a] text-white px-8 py-4 rounded-full font-semibold transition-colors"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#1e1e6e]" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#00b4d8] mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="https://images.pexels.com/photos/2131967/pexels-photo-2131967.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Fish pond construction"
                  width={280}
                  height={350}
                  className="rounded-2xl object-cover w-full h-64"
                />
                <Image
                  src="https://images.pexels.com/photos/3696395/pexels-photo-3696395.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Greenhouse farming"
                  width={280}
                  height={350}
                  className="rounded-2xl object-cover w-full h-64 mt-8"
                />
                <Image
                  src="https://images.pexels.com/photos/2131828/pexels-photo-2131828.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Fish harvesting"
                  width={280}
                  height={350}
                  className="rounded-2xl object-cover w-full h-64 -mt-8"
                />
                <Image
                  src="https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Irrigation system"
                  width={280}
                  height={350}
                  className="rounded-2xl object-cover w-full h-64"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
                Your Trusted Partner in Aquaculture
              </h2>
              <div className="w-20 h-1 bg-[#00b4d8] mb-8" />

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#00b4d8]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-[#00b4d8]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1e1e6e] mb-1">Expert Knowledge</h3>
                    <p className="text-gray-600">Over a decade of hands-on experience in aquaculture and fish farming.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#00b4d8]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-[#00b4d8]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1e1e6e] mb-1">Dedicated Support</h3>
                    <p className="text-gray-600">We support our clients from project planning through to successful harvest.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#00b4d8]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Fish className="w-6 h-6 text-[#00b4d8]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1e1e6e] mb-1">Quality Products</h3>
                    <p className="text-gray-600">Premium fingerlings, fish feeds, and equipment for optimal results.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#00b4d8]" ref={ctaRef}>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Fish Farming Journey?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Contact us today for a free consultation and let us help you build 
              a successful aquaculture business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+254704460604"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1e1e6e] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors text-lg"
              >
                Call +254 704 460604
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1e1e6e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#2a2a8a] transition-colors text-lg"
              >
                Get in Touch
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
