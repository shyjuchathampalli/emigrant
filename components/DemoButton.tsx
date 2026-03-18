"use client";

import { useDemo } from "@/context/DemoContext";

export default function DemoButton({ children }: any) {

    const { openDemo } = useDemo();

    return (

        <button
            onClick={openDemo}
            className="
                bg-[#c1293e]
                text-white
                px-6 py-3
                rounded-lg
                font-medium
                hover:bg-[#a82235]
                transition
                shadow-md
                hover:shadow-lg
            "
        >

            {children}

        </button>

    );

}