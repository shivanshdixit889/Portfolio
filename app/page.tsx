import AboutMe from "@/components/AboutMe";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectGrid from "@/components/ProjectGrid";
import SkillsSection from "@/components/Skills";
import { supabase } from "@/lib/supabase";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  // Fetch data from Supabase (optional/fallback to local if not set)
  const { data: heroData } = await supabase.from("hero").select("*").single();
  const { data: aboutData } = await supabase.from("about_me").select("*").single();
  const { data: projectsData } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
  const { data: skillsData } = await supabase.from("skills").select("*");

  return (
    <main className="min-h-screen bg-cyber-black text-white selection:bg-cyber-green selection:text-black">
      <Navbar />
      <Hero data={heroData || undefined} />
      <AboutMe data={aboutData || undefined} />
      
      <section id="projects" className="py-24 container px-6 mx-auto">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Key Deployments</h2>
          <p className="text-white/50 max-w-lg">
            A selection of my most impactful projects, ranging from secure dashboards to mobile ecosystems.
          </p>
        </div>
        
        <ProjectGrid projects={projectsData || undefined} />
      </section>

      <SkillsSection data={skillsData || undefined} />

      <footer className="py-12 border-t border-white/5 text-center text-sm text-white/30">
        <p>© 2026 Shivansh Dixit. Built with Next.js & Passion for Security.</p>
      </footer>
    </main>
  );
}
