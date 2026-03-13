"use client";

import { motion } from "framer-motion";
import { Github, Shield } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 z-50 w-full glass px-6 py-4 flex items-center justify-between"
    >
      <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
        <Shield className="w-6 h-6 text-cyber-green" />
        <span className="hidden sm:inline">SHIVANSH DIXIT</span>
      </Link>

      <div className="flex items-center gap-8 text-sm font-medium">
        <div className="hidden md:flex items-center gap-6">
          <Link href="/web-projects" className="hover:text-cyber-green transition-colors">Web</Link>
          <Link href="/app-projects" className="hover:text-cyber-green transition-colors">Apps</Link>
          <Link href="/connect" className="hover:text-cyber-green transition-colors">Connect</Link>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          <span className="text-white/60">Status: Secure</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://github.com/shivanshdixit889" target="_blank" className="hover:text-cyber-green transition-colors">
            <Github className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
