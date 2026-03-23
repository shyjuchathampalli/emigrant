"use client";

import { motion } from "framer-motion";
import {
  Hospital,
  Utensils,
  Laptop,
  Landmark,
  Briefcase
} from "lucide-react";

const sectors = [
  {
    icon: Hospital,
    title: "Care Homes",
    desc: "Large sponsored workforce requiring constant visa and documentation monitoring."
  },
  {
    icon: Utensils,
    title: "Hospitality Businesses",
    desc: "High turnover migrant workforce creating complex compliance obligations."
  },
  {
    icon: Laptop,
    title: "IT & Consulting Firms",
    desc: "Startups and scaleups sponsoring global engineering talent."
  },
  {
    icon: Landmark,
    title: "Recruitment Agencies",
    desc: "Highly regulated firms managing international professionals."
  },
  {
    icon: Briefcase,
    title: "Professional Services Firms",
    desc: "Law firms and consultancies sponsoring international specialists."
  }
];

export default function Who() {

  return (
    <section className="py-32 bg-[#F8FAFC]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-[#0b2150]">
            Built For Organisations Sponsoring Global Talent
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            eMigrant is designed for industries where immigration compliance
            is critical to business operations.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">

          {sectors.map((sector, index) => {

            const Icon = sector.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-10 bg-white border rounded-xl shadow-sm hover:shadow-xl transition"
              >

                <div className="w-12 h-12 bg-[#c1293e] text-white rounded-lg flex items-center justify-center mb-6">
                  <Icon size={20} />
                </div>

                <h3 className="text-lg font-semibold text-[#0b2150]">
                  {sector.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {sector.desc}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}