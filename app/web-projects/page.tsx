import Navbar from "@/components/Navbar";
import { ExternalLink, Github, Database } from "lucide-react";
import Link from "next/link";
import { supabase, getPublicUrl } from "@/lib/supabase";

export const revalidate = 60;

export default async function WebProjects() {
  const { data: webProjects } = await supabase
    .from("projects")
    .select("*")
    .eq("type", "web")
    .order("created_at", { ascending: false });

  const displayProjects = webProjects || [];

  return (
    <main className="min-h-screen bg-cyber-black text-white pt-32 px-6">
      <Navbar />
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">Web <span className="text-gradient">Deployments</span></h1>
          <p className="text-white/50 max-w-2xl text-lg">
            High-performance web applications built with modern stacks and secured with Supabase.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12">
          {displayProjects.map((project, idx) => (
            <div 
              key={idx}
              className="glass border-cyber rounded-3xl overflow-hidden flex flex-col lg:flex-row"
            >
              <div className="lg:w-1/2 aspect-video relative bg-white/5 border-r border-white/5 overflow-hidden">
                {project.image_path ? (
                  <img 
                    src={getPublicUrl(project.image_path)} 
                    alt={project.title}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white/10 font-mono italic">
                     SCREENSHOT_PLACEHOLDER
                  </div>
                )}
              </div>
              
              <div className="p-10 lg:w-1/2 space-y-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-cyber-green text-xs font-mono">
                  <Database className="w-3 h-3" />
                  POWERED_BY_SUPABASE
                </div>
                <h2 className="text-3xl font-bold">{project.title}</h2>
                <p className="text-white/60 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags?.map((t: string) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/50">{t}</span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  {project.link && (
                    <Link href={project.link} target="_blank" className="flex items-center gap-2 px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-cyber-green transition-colors">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </Link>
                  )}
                  <Link href={project.github} target="_blank" className="flex items-center gap-2 px-6 py-2 border-cyber glass rounded-lg hover:text-cyber-green transition-colors">
                    <Github className="w-4 h-4" /> Code
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
