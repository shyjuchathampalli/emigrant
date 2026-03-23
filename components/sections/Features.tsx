"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  BellRing,
  ClipboardCheck,
  BarChart3,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    image: "/screen1.png",
    icon: BellRing,
    title: "Digital Compliance Dashboard",
    desc: "A real-time view of your sponsor compliance status. Monitor worker records, visa status, documentation gaps, and compliance alerts.",
    gradient: "from-[#0b2150]/80 via-[#0b2150]/40 to-transparent",
  },
  {
    image: "/screen2.png",
    icon: ClipboardCheck,
    title: "Worker Record Management",
    desc: "Maintain complete migrant worker files, including passports, visas, right-to-work documents, BRP details, employment contracts, salary records, and contact information",
    gradient: "from-[#0b2150]/80 via-[#c1293e]/40 to-transparent",
  },
  {
    image: "/screen3.png",
    icon: BarChart3,
    title: "UKVI Compliance Monitoring",
    desc: "Automated monitoring aligned with Home Office sponsor guidance, enabling you to track key compliance obligations including record keeping, reporting duties, attendance monitoring, and salary compliance.",
    gradient: "from-[#0b2150]/80 via-[#0b2150]/30 to-transparent",
  },
  {
    image: "/screen4.png",
    icon: BellRing,
    title: "AI Compliance Alerts",
    desc: "Never miss a compliance obligation again. eMigrant proactively alerts you when visas are expiring, documents are missing, compliance risks arise, or worker data requires updating.",
    gradient: "from-[#0b2150]/80 via-[#c1293e]/30 to-transparent",
  },
  {
    image: "/screen5.png",
    icon: ClipboardCheck,
    title: "Digital Audit Readiness",
    desc: "Be fully prepared for a UKVI compliance visit at any time with instantly generated, structured audit files — including migrant worker records, right-to-work evidence, salary data, attendance records, and HR policies — all organised and inspection-ready.",
    gradient: "from-[#0b2150]/80 via-[#0b2150]/30 to-transparent",
  },
  {
    image: "/screen6.png",
    icon: BarChart3,
    title: "Compliance Reporting",
    desc: "Generate comprehensive, audit-ready reports for sponsor licence compliance reviews, internal HR audits, immigration advisers, and Home Office inspections — ensuring accurate, structured documentation whenever required.",
    gradient: "from-[#0b2150]/80 via-[#c1293e]/30 to-transparent",
  },
];

export default function Features() {

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(features.length / itemsPerSlide);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <section id="features" className="relative py-20 bg-white overflow-hidden">

      {/* background glow */}

      <div className="absolute -top-32 right-0 w-[500px] h-[400px] bg-[#0b2150]/10 blur-[160px] rounded-full"></div>
      <div className="absolute bottom-[-100px] left-0 w-[450px] h-[350px] bg-[#c1293e]/10 blur-[160px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">

          {/* Left Side */}

          <div className="lg:w-4/12 lg:max-w-lg mb-10 lg:mb-0 lg:sticky lg:top-20">

            <p className="text-sm uppercase tracking-[0.3em] text-[#c1293e] font-semibold">
              Platform Capabilities
            </p>

            <h2 className="text-3xl md:text-4xl tracking-tight text-[#0b2150] font-semibold mt-3">
              Compliance Infrastructure
              <span className="block text-[#c1293e] mt-2">
                Built for Sponsor Licence Holders
              </span>
            </h2>

            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              eMigrant provides the essential tools organisations need to manage migrant workforce compliance with clarity, automation, and confidence.
            </p>

          </div>

          {/* Slider */}

          <div className="lg:flex-1 relative">

            <div className="overflow-hidden">

              <motion.div
                className="flex gap-7"
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 35 }}
              >

                {Array.from({ length: totalSlides }).map((_, slideIdx) => {

                  const slideItems = features.slice(
                    slideIdx * itemsPerSlide,
                    (slideIdx + 1) * itemsPerSlide
                  );

                  return (
                    <div
                      key={slideIdx}
                      className="flex-shrink-0 w-full grid grid-cols-1 md:grid-cols-3 gap-7"
                    >
                      {slideItems.map((feature, idx) => {

                        const Icon = feature.icon;

                        return (
                          <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-400"
                          >

                            {/* Image */}

                            <div
                              className="relative aspect-[4/3] cursor-pointer overflow-hidden"
                              onClick={() => setSelectedImage(feature.image)}
                            >

                              <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* gradient overlay */}

                              <div
                                className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-100 group-hover:opacity-0 transition-opacity duration-500`}
                              />

                              {/* icon */}

                              <div className="absolute inset-0 flex items-center justify-center z-10">

                                <Icon
                                  className="text-white drop-shadow-lg group-hover:scale-110 transition-transform"
                                  size={38}
                                />

                              </div>

                              {/* hover label */}

                              <div className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition">

                                <span className="px-5 py-2.5 bg-white/90 backdrop-blur rounded-full text-sm font-medium text-[#0b2150] shadow">
                                  View larger
                                </span>

                              </div>

                            </div>

                            {/* Content */}

                            <div className="p-6 space-y-2">

                              <h3 className="text-lg font-semibold text-[#0b2150]">
                                {feature.title}
                              </h3>

                              <p className="text-gray-600 text-sm leading-relaxed">
                                {feature.desc}
                              </p>

                            </div>

                          </motion.div>
                        );
                      })}
                    </div>
                  );
                })}

              </motion.div>

            </div>

            {/* arrows */}

            {totalSlides > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-white border border-gray-200 shadow hover:bg-[#0b2150] hover:text-white transition flex items-center justify-center"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-white border border-gray-200 shadow hover:bg-[#c1293e] hover:text-white transition flex items-center justify-center"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

          </div>

        </div>

      </div>


      {/* modal */}

      <AnimatePresence>

        {selectedImage && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >

            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              className="relative max-w-6xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                className="absolute top-4 right-4 z-10 p-3 bg-[#0b2150]/80 rounded-full text-white hover:bg-[#c1293e] transition"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} />
              </button>

              <div className="relative w-full h-[70vh] md:h-[80vh]">

                <Image
                  src={selectedImage}
                  alt="Feature preview"
                  fill
                  className="object-contain"
                />

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}