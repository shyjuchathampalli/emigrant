"use client";

import Image from "next/image";
import DemoButton from "@/components/DemoButton";
import { ShieldCheck, Fingerprint, FileCheck } from "lucide-react";

export default function Hero() {

  return (

    <section className="relative bg-white overflow-hidden">

      {/* Blue wave gradient background */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#0b2150]/10 via-white to-white pointer-events-none" />

      <div className="absolute -top-32 right-0 w-[700px] h-[500px] bg-[#0b2150]/10 blur-[140px] rounded-full" />



      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-10">

        {/* Headline */}

        <div className="text-center max-w-4xl mx-auto">

          <h1 className="text-4xl md:text-5xl font-bold text-[#0b2150] leading-tight tracking-tight">

            STAY COMPLIANT. HIRE SMART.
            <br />
            UKVI-READY SPONSORSHIP SAAS.

          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">

            The definitive solution for UK companies managing migrant workers,
            ensuring every audit is passed with confidence.

          </p>

        </div>



        {/* UI Dashboard Section */}

        <div className="relative flex justify-center mt-12">

          {/* Left background icon */}

          <div className="hidden lg:block absolute left-0 top-16 opacity-20">

            <Fingerprint size={120} className="text-[#0b2150]" />

          </div>


          {/* Dashboard Screenshot */}

          <Image
            src="/ui_screen.png"
            alt="eMigrant Dashboard"
            width={820}
            height={500}
            priority
            className="rounded-xl shadow-xl border border-gray-200"
          />


          {/* Right background icon */}

          <div className="hidden lg:block absolute right-0 top-16 opacity-20">

            <ShieldCheck size={120} className="text-[#0b2150]" />

          </div>

        </div>



        {/* Existing Text Section (Retained) */}

        <div className="text-center max-w-3xl mx-auto mt-14 space-y-6">

          <p className="text-gray-600 text-lg leading-relaxed">

            eMigrant is an AI-powered compliance platform helping UK employers
            manage sponsor licence duties, automate right-to-work checks,
            track worker documentation, and remain audit-ready at all times.

          </p>



          {/* CTA Buttons */}

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <button
              className="border border-[#0b2150]/30 text-[#0b2150]
                         hover:bg-[#0b2150] hover:text-white
                         transition px-7 py-3 rounded-lg font-medium"
            >
              Start Free Compliance Check
            </button>

            <DemoButton>
            Book a Demo
            </DemoButton>

          </div>



          {/* Stats */}

          <div className="grid grid-cols-3 gap-8 text-center pt-10">

            <div>

              <p className="text-3xl font-semibold text-[#0b2150]">
                90%
              </p>

              <p className="text-sm text-gray-500 mt-1">
                reduction in compliance errors
              </p>

            </div>


            <div>

              <p className="text-3xl font-semibold text-[#0b2150]">
                24/7
              </p>

              <p className="text-sm text-gray-500 mt-1">
                automated compliance monitoring
              </p>

            </div>


            <div>

              <p className="text-3xl font-semibold text-[#0b2150]">
                Audit-Ready
              </p>

              <p className="text-sm text-gray-500 mt-1">
                digital compliance records
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}