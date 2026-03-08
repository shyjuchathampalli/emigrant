"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "£49",
        workers: "Up to 10 workers",
        features: [
            "Digital compliance dashboard",
            "Worker record management",
            "Right-to-work verification",
            "Visa expiry tracking"
        ],
        highlight: false
    },
    {
        name: "Professional",
        price: "£129",
        workers: "Up to 50 workers",
        features: [
            "Everything in Starter",
            "UKVI compliance monitoring",
            "AI compliance alerts",
            "Digital audit readiness",
            "Compliance reporting"
        ],
        highlight: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        workers: "Unlimited workers",
        features: [
            "Unlimited workforce records",
            "Advanced compliance reporting",
            "Dedicated onboarding",
            "Priority support",
            "Enterprise integrations"
        ],
        highlight: false
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="relative py-32 bg-[#F8FAFC]">

            {/* section divider */}

            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#14B8A6]/40 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}

                <div className="text-center max-w-3xl mx-auto">

                    <h2 className="text-4xl md:text-5xl font-semibold text-[#0B1215]">
                        Transparent Pricing
                    </h2>

                    <p className="mt-6 text-lg text-gray-600">
                        Choose the plan that matches your organisation’s workforce
                        size and compliance needs.
                    </p>

                </div>

                {/* Pricing Grid */}

                <div className="grid md:grid-cols-3 gap-10 mt-20">

                    {plans.map((plan, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`rounded-xl border p-8 transition duration-300
              ${plan.highlight
                                    ? "bg-white border-[#14B8A6] shadow-xl scale-105"
                                    : "bg-white border-gray-200 hover:shadow-lg"
                                }`}
                        >

                            {/* Plan name */}

                            <h3 className="text-xl font-semibold text-[#0B1215]">
                                {plan.name}
                            </h3>

                            {/* Price */}

                            <div className="mt-6 flex items-end gap-2">

                                <span className="text-4xl font-bold text-[#0F766E]">
                                    {plan.price}
                                </span>

                                {plan.price !== "Custom" && (
                                    <span className="text-gray-500">/month</span>
                                )}

                            </div>

                            {/* Workers */}

                            <p className="mt-3 text-gray-600">
                                {plan.workers}
                            </p>

                            {/* Features */}

                            <ul className="mt-8 space-y-3">

                                {plan.features.map((feature, i) => (

                                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">

                                        <Check size={16} className="text-[#0F766E] mt-1" />

                                        {feature}

                                    </li>

                                ))}

                            </ul>

                            {/* CTA */}

                            <button
                                className={`mt-10 w-full py-3 rounded-lg font-medium transition
                ${plan.highlight
                                        ? "bg-[#0F766E] text-white hover:bg-[#0d5f58]"
                                        : "border border-gray-300 hover:bg-gray-100"
                                    }`}
                            >

                                {plan.price === "Custom" ? "Contact Sales" : "Get Started"}

                            </button>

                        </motion.div>

                    ))}

                </div>

            </div>
        </section>
    );
}