"use client";

import { useDemo } from "@/context/DemoContext";

export default function DemoButton({ children }: any) {

    const { openDemo } = useDemo();

    return (

        <button
            onClick={openDemo}
            className="bg-[#0F766E] text-white px-6 py-3 rounded-lg hover:bg-[#0c5f59] transition"
        >

            {children}

        </button>

    );
}