"use client";

import { useDemo } from "@/context/DemoContext";

export default function DemoButtonWhite({ children }: any) {

    const { openDemo } = useDemo();

    return (

        <button
            onClick={openDemo}
            className="
                bg-white
                text-[#c1293e]
                px-6 py-3
                rounded-lg
                font-medium
                border border-[#c1293e]
                hover:bg-[#c1293e]
                hover:text-white
                transition
            "
        >

            {children}

        </button>

    );

}