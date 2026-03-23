"use client";

import Image from "next/image";
import DemoButton from "@/components/DemoButton";

export default function Navbar() {

    return (

        <header className="fixed top-0 w-full z-50">

            {/* Glass Background */}

            <div className="absolute inset-0 bg-[#0b2150]/90 backdrop-blur-xl border-b border-white/10"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <nav className="flex items-center justify-between h-[78px]">

                    {/* Logo */}

                    <div className="flex items-center">

                        <Image
                            src="/emigrant-logo.png"
                            alt="eMigrant Logo"
                            width={160}
                            height={42}
                            priority
                            className="object-contain"
                        />

                    </div>


                    {/* Navigation Links */}

                    <div className="hidden md:flex items-center gap-10 text-sm font-medium">


                        <a
                            href="#problem"
                            className="text-gray-300 hover:text-white transition"
                        >
                            Why eMigrant
                        </a>

                        <a
                            href="#solution"
                            className="text-gray-300 hover:text-white transition"
                        >
                            Solution
                        </a>

                        <a
                            href="#features"
                            className="text-gray-300 hover:text-white transition"
                        >
                            Features
                        </a>

                        <a
                            href="#pricing"
                            className="text-gray-300 hover:text-white transition"
                        >
                            Pricing
                        </a>

                        

                    </div>


                    {/* Right Side */}

                    <div className="flex items-center gap-4">

                        {/* Login */}

                        <a
                            href="#login"
                            className="hidden md:block text-gray-300 hover:text-white text-sm transition"
                        >
                            Log In
                        </a>

                        {/* CTA */}

                        <DemoButton>
                        Book Demo
                        </DemoButton>

                    </div>

                </nav>

            </div>


            {/* Bottom Glow */}

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[120px] bg-[#c1293e]/30 blur-[120px] opacity-60 pointer-events-none"></div>

        </header>

    );
}