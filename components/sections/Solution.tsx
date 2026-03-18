"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

const features = [
    "Centralised migrant worker record management",
    "Automated visa expiry and compliance deadline tracking",
    "Digital Right-to-Work verification workflow",
    "Home Office compliant documentation management",
    "Instant preparation for UKVI compliance visits",
];

export default function Solution() {

    return (

        <section id="solution" className="py-28 bg-gradient-to-b from-white to-[#F7F9FC] relative overflow-hidden">

            {/* Background brand glow */}

            <div className="absolute top-[-120px] right-[-120px] w-[500px] h-[500px] bg-[#0b2150]/10 rounded-full blur-[160px]"></div>

            <div className="absolute bottom-[-120px] left-[-120px] w-[500px] h-[500px] bg-[#c1293e]/10 rounded-full blur-[160px]"></div>


            <div className="max-w-7xl mx-auto px-6 relative">

                {/* Header */}

                <div className="text-center max-w-3xl mx-auto">

                    <p className="text-sm uppercase tracking-[0.3em] text-[#c1293e] font-semibold">
                        The Solution
                    </p>

                    <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-[#0b2150] leading-tight">

                        A Smarter Infrastructure
                        <span className="block text-[#c1293e]">
                            for Sponsor Licence Compliance
                        </span>

                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">

                        eMigrant replaces fragmented spreadsheets and manual record keeping
                        with a <span className="font-semibold text-[#0b2150]">structured digital compliance system</span>.
                        The platform continuously monitors sponsor obligations,
                        manages migrant worker documentation,
                        and proactively alerts organisations before
                        <span className="font-semibold text-[#0b2150]"> compliance risks emerge.</span>

                    </p>

                </div>


                {/* Layout */}

                <div className="grid lg:grid-cols-2 gap-24 items-center mt-24">

                    {/* Image */}

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >

                        {/* subtle glow */}

                        <div className="absolute -inset-6 bg-[#0b2150]/10 blur-3xl rounded-3xl"></div>

                        <div className="relative w-full h-[420px] lg:h-[460px]">

                            <Image
                                src="/emigrant-solution.jpg"
                                alt="eMigrant compliance dashboard"
                                fill
                                className="object-cover rounded-xl shadow-xl border border-gray-200"
                            />

                        </div>

                    </motion.div>


                    {/* Feature Blocks */}

                    <div className="space-y-6">

                        {features.map((item, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                viewport={{ once: true }}
                                className="flex gap-4 items-start p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition group"
                            >

                                {/* Icon */}

                                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#0b2150]/10 group-hover:bg-[#c1293e]/15 transition">

                                    <CheckCircle
                                        className="text-[#0b2150] group-hover:text-[#c1293e] transition"
                                        size={18}
                                    />

                                </div>


                                {/* Text */}

                                <p className="text-gray-700 text-base leading-relaxed">

                                    {item}

                                </p>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </div>

        </section>

    );

}