"use client";

import { BookOpen, Star, GraduationCap } from "lucide-react";

interface AboutMeProps {
  data?: {
    headline?: string;
    bio?: string;
    education?: string;
    focus?: string;
  };
}

export default function AboutMe({ data }: AboutMeProps) {
  const headline = data?.headline || "I’m Shivansh. I’m 11, and I love to build.";
  const bio = data?.bio || "While most kids are playing video games, I'm learning how they are built and how to keep them secure. Currently studying in Class 4 at Sumitra Modern School, Sitapur, I have dedicated myself to mastering the art of coding and ethical hacking.";
  const education = data?.education || "Class 4, Sumitra Modern School, Sitapur, UP, India.";
  const focus = data?.focus || "Advanced React, Next.js, and Network Security.";

  return (
    <section className="py-24 container px-6 mx-auto">
      <div className="glass border-cyber rounded-3xl p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 text-cyber-green text-sm font-mono px-3 py-1 rounded-full bg-cyber-green/10 border border-cyber-green/20">
            <Star className="w-3 h-3" />
            STORY_OF_A_PRODIGY
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            {headline.split("love to build.")[0]} <span className="text-gradient">love to build.</span>
          </h2>

          <p className="text-white/60 text-lg leading-relaxed">
            {bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
              <GraduationCap className="w-6 h-6 text-cyber-green" />
              <div>
                <h4 className="font-bold">Education</h4>
                <p className="text-sm text-white/40 text-left">{education}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
              <BookOpen className="w-6 h-6 text-electric-indigo" />
              <div>
                <h4 className="font-bold">Focus</h4>
                <p className="text-sm text-white/40 text-left">{focus}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/3 aspect-square relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyber-green to-electric-indigo rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="relative h-full w-full glass border-cyber rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4">
             <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyber-green to-electric-indigo flex items-center justify-center text-3xl font-bold">
               SD
             </div>
             <div>
               <h3 className="text-xl font-bold">Shivansh Dixit</h3>
               <p className="text-sm text-white/40">The Young Developer</p>
             </div>
             <p className="text-xs text-white/30 italic">
               &quot;Age is just a number. Code is my language.&quot;
             </p>
          </div>
        </div>
      </div>
    </section>
  );
}
