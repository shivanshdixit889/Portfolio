"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Lock, Smartphone, Globe } from "lucide-react";
import Link from "next/link";
import { getPublicUrl } from "@/lib/supabase";

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  link?: string;
  type: "web" | "app" | "security";
  image_path?: string;
  screen_paths?: string[];
}

const projects: Project[] = [
  {
    title: "E-Commerce Mobile Pro",
    description: "High-performance React Native app with biometric authentication and offline support.",
    tags: ["React Native", "Firebase", "Redux", "Stripe"],
    github: "https://github.com/shivanshdixit889",
    type: "app",
  },
  {
    title: "AI Portfolio Engine",
    description: "A server-side rendered portfolio generator that optimizes SEO and performance.",
    tags: ["React", "TypeScript", "Tailwind", "Vercel"],
    github: "https://github.com/shivanshdixit889",
    type: "web",
  },
];

export default function ProjectGrid({ projects: propProjects }: { projects?: Project[] }) {
  const displayProjects = propProjects || projects;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {displayProjects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
  const Icon = project.type === "security" ? Lock : project.type === "app" ? Smartphone : Globe;
  const imageUrl = project.image_path 
    ? getPublicUrl(project.image_path) 
    : project.screen_paths?.[0] 
      ? getPublicUrl(project.screen_paths[0]) 
      : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative glass border-cyber rounded-2xl overflow-hidden hover:bg-white/5 transition-all flex flex-col"
    >
      {imageUrl && (
        <div className="aspect-video w-full overflow-hidden border-b border-white/5">
          <img 
            src={imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyber-green/50 transition-colors">
              <Icon className="w-5 h-5 text-cyber-green" />
            </div>
            <div className="flex items-center gap-3">
              <Link href={project.github} target="_blank" className="text-white/40 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </Link>
              {project.link && (
                <Link href={project.link} target="_blank" className="text-white/40 hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold group-hover:text-cyber-green transition-colors">{project.title}</h3>
            <p className="text-sm text-white/50 mt-2 line-clamp-2">{project.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/60">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
