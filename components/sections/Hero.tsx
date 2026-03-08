import DemoButton from "@/components/DemoButton";

export default function Hero() {
    return (
        <section className="relative bg-[#0B1215] text-white overflow-hidden">

            {/* Background Gradient Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F766E]/30 via-transparent to-[#14B8A6]/20 blur-3xl opacity-40 pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">

                <div className="text-center max-w-4xl mx-auto">

                    {/* Tagline */}
                    <p className="text-sm uppercase tracking-widest text-[#14B8A6] font-medium">
                        UKVI Sponsor Compliance Platform
                    </p>

                    {/* Headline */}
                    <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                        Stay Compliant. <br />
                        <span className="text-[#14B8A6]">Stay Confident.</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="mt-8 text-lg md:text-xl text-gray-300 leading-relaxed">
                        eMigrant is an AI-powered compliance platform helping UK employers
                        manage sponsor licence duties, automate right-to-work checks,
                        track worker documentation, and remain audit-ready at all times.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">

                        <button className="border border-white/20 hover:border-[#14B8A6] hover:text-[#14B8A6] transition-all duration-300 px-8 py-4 rounded-xl font-medium">
                            Start Free Compliance Check
                        </button>

                        <DemoButton>
                            Book Demo
                        </DemoButton>

                    </div>

                    {/* Trust Stats */}
                    <div className="mt-16 grid grid-cols-3 gap-8 text-center max-w-2xl mx-auto text-gray-300">

                        <div>
                            <p className="text-3xl font-semibold text-white">90%</p>
                            <p className="text-sm mt-2">reduction in compliance errors</p>
                        </div>

                        <div>
                            <p className="text-3xl font-semibold text-white">24/7</p>
                            <p className="text-sm mt-2">automated compliance monitoring</p>
                        </div>

                        <div>
                            <p className="text-3xl font-semibold text-white">Audit-Ready</p>
                            <p className="text-sm mt-2">digital compliance records</p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}