import DemoButton from "@/components/DemoButton";

export default function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 bg-[#0B1215]/80 backdrop-blur-md border-b border-white/5">

            <div className="max-w-7xl mx-auto px-6">

                <nav className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <div className="text-lg font-semibold tracking-tight text-[#14B8A6]">
                        eMigrant
                    </div>

                    {/* Right Side Menu */}
                    <div className="flex items-center gap-8">

                        <a
                            href="#features"
                            className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                        >
                            Features
                        </a>

                        <a
                            href="#pricing"
                            className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                        >
                            Pricing
                        </a>

                        <a
                            href="#security"
                            className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                        >
                            Security
                        </a>

                        {/* CTA Button */}
                        <DemoButton>
                            Book Demo
                        </DemoButton>

                    </div>

                </nav>

            </div>

        </header>
    );
}