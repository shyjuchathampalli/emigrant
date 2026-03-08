"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    BellRing,
    ClipboardCheck,
    BarChart3
} from "lucide-react";

const mainFeatures = [
    {
        image: "/screen1.png",
        title: "Digital Compliance Dashboard",
        desc: "Monitor sponsor licence obligations, worker records, and compliance risks from a unified dashboard."
    },
    {
        image: "/screen2.png",
        title: "Worker Record Management",
        desc: "Maintain structured migrant worker documentation in a secure and centralised system."
    },
    {
        image: "/screen3.png",
        title: "UKVI Compliance Monitoring",
        desc: "Continuously track sponsor licence duties and maintain compliance with evolving Home Office regulations."
    }
];

const secondaryFeatures = [
    {
        icon: BellRing,
        title: "AI Compliance Alerts",
        desc: "Receive proactive alerts before visa expiry dates and reporting deadlines."
    },
    {
        icon: ClipboardCheck,
        title: "Digital Audit Readiness",
        desc: "Prepare instantly for UKVI compliance visits with organised documentation."
    },
    {
        icon: BarChart3,
        title: "Compliance Reporting",
        desc: "Generate structured compliance reports for internal oversight."
    }
];

export default function Features() {
    return (
        <section id="features" className="relative py-32 bg-white">

            {/* SECTION DIVIDER */}

            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#14B8A6]/40 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}

                <div className="text-center max-w-3xl mx-auto">

                    <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#0B1215]">
                        Compliance Infrastructure
                        <span className="block text-[#0F766E]">
                            Built for Modern Employers
                        </span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600">
                        eMigrant provides the essential tools organisations need
                        to manage migrant workforce compliance with clarity,
                        automation, and confidence.
                    </p>

                </div>

                {/* MAIN PRODUCT FEATURES */}

                <div className="grid lg:grid-cols-3 gap-10 mt-20">

                    {mainFeatures.map((feature, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden"
                        >

                            {/* PRODUCT SCREENSHOT */}

                            <div className="relative h-[180px] bg-gray-100">

                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-cover"
                                />

                            </div>

                            {/* TEXT */}

                            <div className="p-6">

                                <h3 className="text-lg font-semibold text-[#0B1215]">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                                    {feature.desc}
                                </p>

                            </div>

                        </motion.div>

                    ))}

                </div>

                {/* SECONDARY FEATURES */}

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {secondaryFeatures.map((feature, index) => {

                        const Icon = feature.icon;

                        return (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex gap-4 items-start p-6 rounded-xl border border-gray-200 bg-white hover:shadow-md transition"
                            >

                                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#0F766E]/10">

                                    <Icon className="text-[#0F766E]" size={20} />

                                </div>

                                <div>

                                    <h4 className="font-semibold text-[#0B1215]">
                                        {feature.title}
                                    </h4>

                                    <p className="text-gray-600 text-sm mt-1">
                                        {feature.desc}
                                    </p>

                                </div>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
}