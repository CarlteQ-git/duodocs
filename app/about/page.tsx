"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ChevronDown, ArrowRight, Target, Eye, Heart } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide high-quality aquaculture solutions and support sustainable fish farming practices across Kenya, empowering farmers with knowledge, resources, and technology.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To become the leading aquaculture solutions provider in East Africa, recognized for excellence in fish farming consultancy, construction, and training.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description: "We are committed to integrity, quality, sustainability, and customer satisfaction in everything we do. We believe in building lasting relationships with our clients.",
  },
];

const milestones = [
  { year: "2014", title: "Company Founded", description: "Timwa Fisheries was established by Martin Nguri with a vision to transform fish farming in Kenya." },
  { year: "2016", title: "Expanded Services", description: "Added greenhouse construction and irrigation services to our portfolio." },
  { year: "2019", title: "500+ Projects", description: "Reached a milestone of completing over 500 successful fish farming projects." },
  { year: "2022", title: "Training Center", description: "Launched comprehensive fish farming training programs for aspiring farmers." },
  { year: "2024", title: "Regional Growth", description: "Expanded operations to serve clients across multiple counties in Kenya." },
];

export default function AboutPage() {
  const missionRef = useRef(null);
  const missionInView = useInView(missionRef, { once: true, amount: 0.3 });
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/2131828/pexels-photo-2131828.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Fish farming"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#1e1e6e]/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#00b4d8]/20 text-[#00b4d8] px-4 py-1 rounded-full text-sm font-medium mb-6">
              Timwa Fisheries
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <div className="w-20 h-1 bg-[#00b4d8] mx-auto mb-6" />
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Pioneering sustainable fish farming solutions in Kenya since 2014.
              Founded by Martin Nguri with a passion for aquaculture.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <a href="#story" className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
              <span className="text-sm mb-2">Learn More</span>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ChevronDown size={24} />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
                Building a Better Future for Fish Farming
              </h2>
              <div className="w-20 h-1 bg-[#00b4d8] mb-8" />
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Timwa Fisheries was founded by Martin Nguri with a clear mission: to make professional 
                aquaculture accessible to farmers across Kenya. What started as a small consultancy 
                has grown into a comprehensive aquaculture solutions provider.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Over the years, we have helped hundreds of farmers establish successful fish farming 
                operations. From small-scale backyard ponds to large commercial ventures, we bring 
                the same level of dedication and expertise to every project.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, Timwa Fisheries offers a complete range of services including pond construction, 
                greenhouse construction, drip line installation, water farm plumbing, training, and 
                market linkage. We continue to innovate and expand our services to meet the evolving 
                needs of the aquaculture industry.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/2131967/pexels-photo-2131967.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Timwa Fisheries founder"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#00b4d8] text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24 bg-gray-50" ref={missionRef}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={missionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
              Our Mission, Vision & Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={missionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm text-center"
              >
                <div className="w-16 h-16 bg-[#00b4d8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-[#00b4d8]" />
                </div>
                <h3 className="text-xl font-bold text-[#1e1e6e] mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white" ref={timelineRef}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
              Key Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#1e1e6e] text-white rounded-full flex items-center justify-center font-bold">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-bold text-[#1e1e6e] mb-2">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#00b4d8]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Let us help you build a successful fish farming operation. 
            Contact us today for a free consultation.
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
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
