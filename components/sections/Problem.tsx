"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    FileWarning,
    FolderSearch,
    FileSpreadsheet,
    AlertTriangle,
    BadgeAlert
} from "lucide-react";

const problems = [
    {
        icon: FileWarning,
        title: "Right-to-Work Evidence Often Goes Missing",
        desc: "Across many organisations, essential right-to-work documentation is stored inconsistently or not retained properly — creating immediate compliance exposure."
    },
    {
        icon: FolderSearch,
        title: "Employee Records Become Fragmented",
        desc: "Worker documentation, contracts, and visa records are scattered across folders, emails, and HR systems with no single source of truth."
    },
    {
        icon: FileSpreadsheet,
        title: "Compliance Is Managed in Spreadsheets",
        desc: "Manual spreadsheets remain the default tool for tracking migrant workforce data — leaving organisations vulnerable to human error."
    },
    {
        icon: AlertTriangle,
        title: "Audit Preparation Happens Too Late",
        desc: "When UKVI compliance visits occur, many employers struggle to assemble the structured documentation required for inspection."
    },
    {
        icon: BadgeAlert,
        title: "Salary Threshold & SOC Errors Slip Through",
        desc: "Incorrect salary thresholds or SOC classifications can place an organisation’s sponsor licence at serious risk."
    }
];

export default function Problem() {

    return (
        <section className="py-32 bg-[#F8FAFC]">

            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}

                <div className="text-center max-w-3xl mx-auto">

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0B1215]">
                        Why Sponsor Compliance Fails
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Most compliance failures do not occur because organisations ignore
                        regulations — they happen because managing sponsor licence
                        obligations manually becomes increasingly difficult as teams
                        and records grow.
                    </p>

                </div>

                {/* Two Column Layout */}

                <div className="grid lg:grid-cols-2 gap-20 items-center mt-20">

                    {/* LEFT IMAGE */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >

                        <Image
                            src="/compliance.png"
                            alt="Compliance workflow dashboard"
                            width={600}
                            height={500}
                            className="rounded-xl shadow-xl"
                        />

                    </motion.div>


                    {/* RIGHT TIMELINE */}

                    <div className="relative">

                        <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gray-200"></div>

                        <div className="space-y-14">

                            {problems.map((item, index) => {

                                const Icon = item.icon;

                                return (

                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 40 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: index * 0.15 }}
                                        viewport={{ once: true }}
                                        className="flex gap-6 items-start"
                                    >

                                        <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#0F766E] text-white shadow-lg">

                                            <Icon size={20} />

                                        </div>

                                        <div>

                                            <h3 className="text-lg font-semibold text-[#0B1215]">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-gray-600 leading-relaxed max-w-xl">
                                                {item.desc}
                                            </p>

                                        </div>

                                    </motion.div>

                                );

                            })}

                        </div>

                    </div>

                </div>

            </div>

            <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[1200px] h-[300px] bg-gradient-to-r from-transparent via-[#14B8A6]/30 to-transparent blur-[140px]"></div>

        </section>
    );
}