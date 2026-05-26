"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  CheckCircle,
  Loader2,
  Facebook,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+254 704 460604"],
    action: "tel:+254704460604",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@timwafisheries.com"],
    action: "mailto:info@timwafisheries.com",
  },
  {
    icon: MapPin,
    title: "Location",
    details: ["Nairobi, Kenya"],
    action: null,
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Saturday", "8:00 AM - 6:00 PM"],
    action: null,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true, amount: 0.3 });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormStatus("submitting");

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contact us"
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
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <div className="w-20 h-1 bg-[#00b4d8] mx-auto mb-6" />
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Have questions about fish farming? Ready to start your aquaculture project? 
              We would love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <a href="#contact-form" className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
              <span className="text-sm mb-2">Send Message</span>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ChevronDown size={24} />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.action ? (
                  <a
                    href={item.action}
                    className="block bg-gray-50 hover:bg-[#00b4d8]/5 p-6 rounded-2xl text-center transition-colors group"
                  >
                    <div className="w-14 h-14 bg-[#00b4d8]/10 group-hover:bg-[#00b4d8] rounded-full flex items-center justify-center mx-auto mb-4 transition-colors">
                      <item.icon className="w-6 h-6 text-[#00b4d8] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1e1e6e] mb-2">{item.title}</h3>
                    {item.details.map((detail) => (
                      <p key={detail} className="text-gray-600">{detail}</p>
                    ))}
                  </a>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-2xl text-center">
                    <div className="w-14 h-14 bg-[#00b4d8]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-6 h-6 text-[#00b4d8]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1e1e6e] mb-2">{item.title}</h3>
                    {item.details.map((detail) => (
                      <p key={detail} className="text-gray-600">{detail}</p>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-20 bg-gray-50" ref={formRef}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Social & Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#00b4d8] font-semibold text-sm uppercase tracking-wider">Reach Out</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e6e] mt-2 mb-6">
                Let&apos;s Start Your Project
              </h2>
              <div className="w-20 h-1 bg-[#00b4d8] mb-8" />
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Whether you are looking to build a fish pond, set up a greenhouse, install 
                irrigation systems, or need expert consultation, we are here to help. 
                Fill out the form and we will get back to you within 24 hours.
              </p>

              {/* Social Links */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#1e1e6e] mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/share/1BE1dSNTtx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#1e1e6e] hover:bg-[#00b4d8] text-white rounded-full flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook size={22} />
                  </a>
                  <a
                    href="https://www.tiktok.com/@martin.nguri?_r=1&_t=ZS-96g20yOWEF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#1e1e6e] hover:bg-[#00b4d8] text-white rounded-full flex items-center justify-center transition-colors"
                    aria-label="TikTok"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-green-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Quick Response via WhatsApp</h3>
                <p className="text-gray-600 mb-4">Get faster responses by messaging us directly on WhatsApp.</p>
                <a
                  href="https://wa.me/254704460604"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100">
                <h3 className="text-2xl font-bold text-[#1e1e6e] mb-6">Send Us a Message</h3>

                {formStatus === "success" ? (
                  <motion.div
                    className="bg-green-50 border border-green-200 rounded-xl p-8 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
                    <h4 className="text-xl font-bold text-gray-800 mb-2">Message Sent!</h4>
                    <p className="text-gray-600">
                      Thank you for reaching out. We will get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.name ? "border-red-500" : "border-gray-200"
                          } focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition-colors`}
                          placeholder="John Doe"
                        />
                        {errors.name && <p className="mt-1 text-red-500 text-sm">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.email ? "border-red-500" : "border-gray-200"
                          } focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition-colors`}
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition-colors"
                          placeholder="+254 700 000 000"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition-colors bg-white"
                        >
                          <option value="">Select a topic</option>
                          <option value="pond-construction">Pond Construction</option>
                          <option value="greenhouse">Greenhouse Construction</option>
                          <option value="drip-line">Drip Line Installation</option>
                          <option value="plumbing">Water Farm Plumbing</option>
                          <option value="fingerlings">Fingerlings & Feeds</option>
                          <option value="training">Training Programs</option>
                          <option value="consultation">Consultation</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.message ? "border-red-500" : "border-gray-200"
                        } focus:outline-none focus:ring-2 focus:ring-[#00b4d8] focus:border-transparent transition-colors resize-none`}
                        placeholder="Tell us about your project or inquiry..."
                      />
                      {errors.message && <p className="mt-1 text-red-500 text-sm">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1e1e6e] hover:bg-[#2a2a8a] text-white px-6 py-4 rounded-xl font-semibold transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={18} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
