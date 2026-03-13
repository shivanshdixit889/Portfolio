import Navbar from "@/components/Navbar";
import { Github, Database } from "lucide-react";
import Link from "next/link";
import { supabase, getPublicUrl } from "@/lib/supabase";

export const revalidate = 60;

export default async function AppProjects() {
  const { data: appProjects } = await supabase
    .from("projects")
    .select("*")
    .eq("type", "app")
    .order("created_at", { ascending: false });

  const displayProjects = appProjects || [];

  return (
    <main className="min-h-screen bg-cyber-black text-white pt-32 px-6">
      <Navbar />
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="space-y-4 text-center">
          <h1 className="text-5xl font-bold tracking-tight">Mobile <span className="text-gradient">Architectures</span></h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Cross-platform mobile applications crafted with React Native and secured with enterprise-grade auth.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-24">
          {displayProjects.map((project, idx) => (
            <div 
              key={idx}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-2 text-cyber-green text-xs font-mono">
                    <Database className="w-3 h-3" />
                    SUPABASE_AUTH_ENABLED
                  </div>
                  <h2 className="text-4xl font-bold">{project.title}</h2>
                  <p className="text-white/60 max-w-xl">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map((t: string) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/50">{t}</span>
                    ))}
                  </div>
                </div>
                <Link href={project.github} target="_blank" className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-cyber-green transition-colors">
                  <Github className="w-4 h-4" /> View Repository
                </Link>
              </div>

              {/* Screens Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {(project.screen_paths as string[] || [1, 2, 3]).map((src, sIdx) => (
                  <div key={sIdx} className="aspect-[9/16] relative glass border-cyber rounded-2xl overflow-hidden group">
                     {typeof src === "string" ? (
                       <img 
                         src={getPublicUrl(src)} 
                         alt={`Screen ${sIdx + 1}`}
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                       />
                     ) : (
                       <div className="flex items-center justify-center h-full text-[10px] text-white/10 font-mono rotate-12">
                          SCREEN_PREVIEW_0{sIdx+1}
                       </div>
                     )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
