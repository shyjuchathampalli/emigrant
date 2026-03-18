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

    <section id="pricing" className="relative py-28 bg-[#F7F9FC] overflow-hidden">

      {/* subtle brand glow */}

      <div className="absolute -top-40 right-0 w-[500px] h-[400px] bg-[#0b2150]/10 blur-[160px] rounded-full"></div>
      <div className="absolute bottom-[-120px] left-0 w-[500px] h-[350px] bg-[#c1293e]/10 blur-[160px] rounded-full"></div>


      {/* divider */}

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c1293e]/40 to-transparent"></div>


      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Header */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="text-sm uppercase tracking-[0.3em] text-[#c1293e] font-semibold">
            Pricing
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#0b2150]">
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

              className={`
                rounded-2xl border p-8 transition duration-300 bg-white
                ${plan.highlight
                  ? "border-[#c1293e] shadow-xl scale-105"
                  : "border-gray-200 hover:shadow-xl"}
              `}
            >

              {/* plan name */}

              <h3 className="text-xl font-semibold text-[#0b2150]">
                {plan.name}
              </h3>


              {/* price */}

              <div className="mt-6 flex items-end gap-2">

                <span className={`text-4xl font-bold ${plan.highlight ? "text-[#c1293e]" : "text-[#0b2150]"}`}>
                  {plan.price}
                </span>

                {plan.price !== "Custom" && (
                  <span className="text-gray-500">/month</span>
                )}

              </div>


              {/* workers */}

              <p className="mt-3 text-gray-600">
                {plan.workers}
              </p>


              {/* features */}

              <ul className="mt-8 space-y-3">

                {plan.features.map((feature, i) => (

                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">

                    <Check
                      size={16}
                      className={`${plan.highlight ? "text-[#c1293e]" : "text-[#0b2150]"} mt-1`}
                    />

                    {feature}

                  </li>

                ))}

              </ul>


              {/* CTA */}

              <button
                className={`
                  mt-10 w-full py-3 rounded-lg font-medium transition
                  ${plan.highlight
                    ? "bg-[#c1293e] text-white hover:bg-[#a82235] shadow-lg shadow-[#c1293e]/30"
                    : "border border-gray-300 text-[#0b2150] hover:bg-[#0b2150] hover:text-white"}
                `}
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