"use client";

import { motion } from "framer-motion";
import { Shield, Layout, Server, Smartphone } from "lucide-react";

const skills = [
  {
    category: "Offensive Security",
    icon: <Shield className="w-5 h-5 text-cyber-green" />,
    items: ["Penetration Testing", "Vulnerability Assessment", "Metasploit", "Nmap", "Wireshark"]
  },
  {
    category: "Web Development",
    icon: <Layout className="w-5 h-5 text-electric-indigo" />,
    items: ["Next.js 15+", "React 19", "TypeScript", "Tailwind CSS", "Three.js"]
  },
  {
    category: "Mobile Architect",
    icon: <Smartphone className="w-5 h-5 text-pink-500" />,
    items: ["React Native", "Expo", "Native Modules", "Mobile Security", "App Store/Play Store"]
  },
  {
    category: "Backend & Cloud",
    icon: <Server className="w-5 h-5 text-orange-500" />,
    items: ["Node.js", "PostgreSQL", "Firebase", "AWS", "Docker"]
  }
];

interface SkillCategory {
  category: string;
  icon: React.ReactNode;
  items: string[];
}

export default function SkillsSection({ data }: { data?: SkillCategory[] }) {
  const displaySkills = data || skills;

  return (
    <section className="py-24 container px-6 mx-auto">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <h2 className="text-4xl font-bold tracking-tight">Technical Arsenal</h2>
        <p className="text-white/50 max-w-lg">
          My expertise spans the entire development lifecycle, with a focus on security and performance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {displaySkills.map((skill, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-2xl glass border-cyber space-y-6"
          >
            <div className="flex items-center gap-3">
              {skill.icon}
              <h3 className="font-bold">{skill.category}</h3>
            </div>
            <ul className="space-y-3">
              {skill.items.map(item => (
                <li key={item} className="text-sm text-white/40 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-cyber-green/50" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
