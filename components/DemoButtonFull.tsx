"use client";

import { useDemo } from "@/context/DemoContext";

export default function DemoButtonFull({ children }: any) {

    const { openDemo } = useDemo();

    return (

        <button
            onClick={openDemo}
            className="
                text-[#0b2150]
                mt-10
                w-full
                px-6 py-3
                rounded-lg
                font-medium
                hover:bg-[#a82235]
                transition
                shadow-md
                hover:shadow-lg
                border border-gray-300 text-[#0b2150] hover:bg-[#0b2150] hover:text-white
            "
        >

            {children}

        </button>

    );

}