"use client";

import { motion } from "framer-motion";
import { Globe, ShieldAlert, FileCheck } from "lucide-react";
import Image from "next/image";

const items = [
  {
    icon: Globe,
    title: "Free Movement Ended",
    desc: "Employers previously hired EU workers without visas or sponsorship obligations."
  },
  {
    icon: ShieldAlert,
    title: "Compliance Became Mandatory",
    desc: "Post-Brexit hiring now requires full sponsor licence oversight and reporting."
  },
  {
    icon: FileCheck,
    title: "Continuous Monitoring Required",
    desc: "Visa validity, salary thresholds and Right-to-Work checks must be tracked continuously."
  }
];

export default function PostBrexit() {

  return (
    <section id="brexit" className="relative py-20 bg-white overflow-hidden">

      {/* Decorative UK Flag Stripe */}

      <div className="absolute top-0 left-0 w-full h-1 flex">

        <div className="w-1/3 bg-[#0b2150]" />
        <div className="w-1/3 bg-white border-t border-b border-gray-200" />
        <div className="w-1/3 bg-[#c1293e]" />

      </div>


      {/* Background Brexit Glow */}

      <div className="absolute top-[-120px] right-[-120px] w-[500px] h-[500px] bg-[#0b2150]/10 rounded-full blur-[160px]" />

      <div className="absolute bottom-[-120px] left-[-120px] w-[500px] h-[500px] bg-[#c1293e]/10 rounded-full blur-[160px]" />


      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* UK Flag Accent */}

        <div className="flex justify-center mt-20 opacity-40">

          <Image
            src="/uk_flag.png"
            alt="United Kingdom"
            width={80}
            height={50}
          />

        </div>

        {/* Header */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-sm uppercase tracking-[0.3em] text-[#c1293e] font-semibold">
            Post-Brexit Reality
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#0b2150]">

            Brexit Changed Immigration Forever

          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">

            Hiring international talent is no longer just HR administration —
            it is now a <b>regulated compliance responsibility</b> for every
            UK sponsor licence employer.

          </p>

        </div>



        {/* Content Grid */}

        <div className="grid md:grid-cols-3 gap-10 mt-20">

          {items.map((item, i) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="group relative p-10 rounded-xl border bg-white shadow-sm hover:shadow-xl transition"
                style={{
                  borderImage: "linear-gradient(90deg,#0b2150,#c1293e) 1"
                }}
              >

                {/* Icon */}

                <div className="w-12 h-12 rounded-lg bg-[#0b2150] text-white flex items-center justify-center mb-6">

                  <Icon size={22} />

                </div>


                {/* Title */}

                <h3 className="text-xl font-semibold text-[#0b2150]">

                  {item.title}

                </h3>


                {/* Description */}

                <p className="mt-4 text-gray-600 leading-relaxed">

                  {item.desc}

                </p>


                {/* Hover Accent */}

                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#c1293e] group-hover:w-full transition-all duration-500" />

              </motion.div>

            );

          })}

        </div>
        

      </div>

    </section>
  );
}