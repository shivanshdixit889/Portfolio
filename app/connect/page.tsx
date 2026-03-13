"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Send, Github, Mail, MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function ConnectPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const { error } = await supabase.from("contacts").insert([
      { full_name: formData.name, email: formData.email, message: formData.message }
    ]);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <main className="min-h-screen bg-cyber-black text-white pt-32 px-6">
      <Navbar />
      <div className="max-w-4xl mx-auto space-y-16 pb-24">
        <header className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">Let&apos;s <span className="text-gradient">Connect</span></h1>
          <p className="text-white/50 text-lg">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <Mail className="w-5 h-5 text-cyber-green" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase font-mono">Email Me</p>
                  <p className="text-sm font-medium">shivanshdixit@example.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <MapPin className="w-5 h-5 text-electric-indigo" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase font-mono">Location</p>
                  <p className="text-sm font-medium">Sitapur, UP, India</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Link href="https://github.com/shivanshdixit889" target="_blank" className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-green transition-colors">
                  <Github className="w-5 h-5 text-white" />
                </Link>
                <div>
                  <p className="text-xs text-white/40 uppercase font-mono">Open Source</p>
                  <p className="text-sm font-medium">@shivanshdixit889</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl glass border-cyber">
              <p className="text-sm text-white/50 italic leading-relaxed">
                &quot;I check my messages daily and usually respond within 24 hours. 
                Looking forward to building something great together!&quot;
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="glass border-cyber rounded-3xl p-8">
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <CheckCircle className="w-16 h-16 text-cyber-green" />
                <h3 className="text-2xl font-bold">Message Sent!</h3>
                <p className="text-white/50 text-sm">Thanks for reaching out, Shivansh will get back to you soon.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="px-6 py-2 border-cyber glass rounded-lg text-sm"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-white/40 uppercase">Full Name</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyber-green focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-white/40 uppercase">Email Address</label>
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyber-green focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-white/40 uppercase">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyber-green focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button 
                  disabled={status === "loading"}
                  type="submit"
                  className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-cyber-green transition-colors disabled:opacity-50"
                >
                  {status === "loading" ? "Sending..." : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p className="text-xs text-red-500 text-center">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
