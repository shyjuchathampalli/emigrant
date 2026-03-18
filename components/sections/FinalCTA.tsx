"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import DemoButtonWhite from "@/components/DemoButtonWhite";

export default function FinalCTA() {

  return (

    <section className="py-32 bg-[#0b2150] text-white">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold"
        >
          Stay Compliant. Hire Global Talent With Confidence.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-6 text-lg text-gray-300"
        >
          eMigrant helps UK sponsor licence employers manage migrant
          workforce compliance with clarity, automation and confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center gap-6"
        >

          <DemoButtonWhite>
                          Book Demo
                      </DemoButtonWhite>

          <button className="border border-white/30 hover:bg-white/10 transition px-8 py-4 rounded-lg">
            Explore Platform
          </button>

        </motion.div>

      </div>

    </section>
  );
}