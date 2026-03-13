"use client";

import { motion } from "framer-motion";
import { Terminal, ShieldCheck, Code2, Smartphone } from "lucide-react";
import Link from "next/link";

interface HeroProps {
  data?: {
    headline?: string;
    subheadline_highlight?: string;
    bio?: string;
  };
}

export default function Hero({ data }: HeroProps) {
  const headline = data?.headline || "Securing and";
  const subheadline_highlight = data?.subheadline_highlight || "Building";
  const bio = data?.bio || "I'm Shivansh Dixit — an 11-year-old tech prodigy from Sitapur, UP. Currently a student in Class 4 at Sumitra Modern School, I specialize in Ethical Hacking, Web Development, and Mobile Architectures.";

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyber-green/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-electric-indigo/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container px-6 flex flex-col items-center text-center space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-green/10 border border-cyber-green/20 text-cyber-green text-xs font-mono">
          <Terminal className="w-3 h-3" />
          SYSTEMS INITIALIZED
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tight max-w-4xl">
          {headline} <br />
          <span className="text-gradient">{subheadline_highlight}</span> the Future
        </h1>

        <p className="max-w-xl text-lg text-white/60">
          {bio}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Link href="/web-projects" className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-cyber-green transition-colors">
            See My Projects
          </Link>
          <Link href="/connect" className="px-8 py-3 border-cyber glass font-bold rounded-lg hover:text-cyber-green transition-colors">
            Let&apos;s Connect
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl mt-24">
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-cyber-green" />}
            title="Ethical Hacker"
            description="Identifying vulnerabilities before they become threats."
          />
          <FeatureCard 
            icon={<Code2 className="w-6 h-6 text-electric-indigo" />}
            title="Web Developer"
            description="Building high-performance, secure web applications."
          />
          <FeatureCard 
            icon={<Smartphone className="w-6 h-6 text-pink-500" />}
            title="App Architect"
            description="Crafting seamless mobile experiences in React Native."
          />
        </div>
      </motion.div>
    </section>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl glass border-cyber text-left space-y-4"
    >
      {icon}
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-white/50">{description}</p>
    </motion.div>
  );
}
