"use client";
//import privacyPolicy from "@/app/privacy-policy/page";
import PrivacyPolicy from "@/app/privacy-policy/page";

import Image from "next/image";

export default function Footer() {

    return (

        <footer className="bg-white border-t border-gray-200">

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

                    {/* Logo + Company Info */}

                    <div className="flex flex-col items-center md:items-start text-center md:text-left">

                        <Image
                            src="/eMigrant-logo2.png"
                            alt="eMigrant"
                            width={100}
                            height={88}
                            className="object-contain"
                        />

                        <p className="mt-4 text-gray-600">
                            Weatherill House, New South Quarter, 23, 
                        </p>
                        <p className="mt-2 text-gray-600">
                            Whitestone Way, Croydon, England, CR0 4WF
                        </p>
                        <p className="mt-4 text-gray-600">
                            London, United Kingdom
                        </p>

                        <p className="mt-4 text-[#0b2150]">
                            Email: <a href="mailto:sales@e-migrant.co.uk" className="text-[#0b2150] hover:underline">
                                sales@e-migrant.co.uk
                            </a>
                        </p>

                    </div>


                    {/* Footer Links */}

                    <div className="flex gap-8 text-sm text-gray-600">

                        <a href="#brexit" className="hover:text-[#0b2150] transition">
                            Why eMigrant
                        </a>

                        <a href="#solution" className="hover:text-[#0b2150] transition">
                            Solution
                        </a>

                        <a href="#features" className="hover:text-[#0b2150] transition">
                            Features
                        </a>

                        <a href="#pricing" className="hover:text-[#0b2150] transition">
                            Pricing
                        </a>

                        

                    </div>

                </div>


                {/* Divider */}

                <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-gray-500">

                    <p>
                        © 2026 OMFYS Technologies UK Ltd. All rights reserved.
                    </p>

                    <div className="flex gap-6">

                        <a href="/privacy-policy" className="hover:text-[#0b2150] transition">
                            Privacy Policy
                        </a>

                        <a href="/esg-policy" className="hover:text-[#0b2150] transition">
                            ESG Policy
                        </a>

                        <a href="/diversity-inclusion-policy" className="hover:text-[#0b2150] transition">
                            Diversity & Inclusion Policy
                        </a>

                        <a href="/health-safety-policy" className="hover:text-[#0b2150] transition">
                            Health & Safety Policy
                        </a>

                    </div>

                </div>

            </div>

        </footer>

    );

}