"use client";

import { useDemo } from "@/context/DemoContext";

export default function DemoButtonWhite({ children }: any) {

    const { openDemo } = useDemo();

    return (

        <button
            onClick={openDemo}
            className="bg-white text-[#0F766E] px-6 py-3 rounded-lg hover:bg-[#0c5f59] transition"
        >

            {children}

        </button>

    );
}