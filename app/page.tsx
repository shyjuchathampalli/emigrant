import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";

import PostBrexit from "@/components/sections/PostBrexit";
import Who from "@/components/sections/Who";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <PostBrexit />

      <Problem />

      <Solution />

      <Features />

      <Who />

      <Pricing />

      <FinalCTA />

      <Footer />

    </main>
  );
}