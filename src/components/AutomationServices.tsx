"use client";

import { useState } from "react";

type Project = {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  category: string;
  complexity: string;
};

const PROJECTS: Project[] = [
  {
    id: 0,
    title: "Sales Pipeline Sync",
    description:
      "Automate lead enrichment and nightly pipeline sync with real-time alerts for stalled deals. Integrates HubSpot, Google Sheets, and Slack notifications.",
    imageSrc: "/download.jpeg",
    category: "Sales Automation",
    complexity: "Advanced",
  },
  {
    id: 1,
    title: "Support Triage with LLM",
    description:
      "AI-powered ticket summarization, automatic intent tagging, and intelligent routing to the right support queue. Reduces response time by 60%.",
    imageSrc: "/download (1).jpeg",
    category: "Customer Support",
    complexity: "Intermediate",
  },
  {
    id: 2,
    title: "Daily Ops Digest",
    description:
      "Automated morning reports aggregating metrics from multiple APIs and databases. Posts comprehensive digests to Slack with actionable insights.",
    imageSrc: "/download (2).jpeg",
    category: "Operations",
    complexity: "Beginner",
  },
  {
    id: 3,
    title: "Data Quality Pipeline",
    description:
      "Scheduled data backfills with automated validation, anomaly detection, and quality alerts. Ensures data integrity across all systems.",
    imageSrc: "/download (3).jpeg",
    category: "Data Engineering",
    complexity: "Advanced",
  },
];

export default function AutomationServices() {
  const [activeId, setActiveId] = useState<number>(0);
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
                <section
        aria-label="Automation Services"
        className="relative -mx-4 sm:mx-0 pb-16"
        style={{
          background: "linear-gradient(135deg, #0B1426 0%, #1E293B 25%, #334155 50%, #475569 75%, #64748B 100%)",
        }}
      >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 text-center">
                 {/* SECTION 1: MAIN HEADING */}
         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
           <span style={{ color: "#60A5FA" }}>AI Automation</span>{" "}
           <span className="text-white">Services</span>
         </h1>
         <p
           className="mx-auto mt-4 sm:mt-6 max-w-3xl text-base sm:text-lg lg:text-xl"
           style={{ color: "#E2E8F0" }}
         >
           We design, implement, and maintain reliable automation systems that integrate your tools,
           streamline operations, and unlock compounding efficiency.
         </p>

                 {/* SECTION 2 + 3 + 4: ENHANCED CONTAINER, BUTTONS, DISPLAY */}
         <div
           className="mx-auto mt-10 sm:mt-12 w-[95%] rounded-2xl backdrop-blur-sm border border-slate-500/30"
           style={{
             background: "linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.8) 50%, rgba(71, 85, 105, 0.9) 100%)",
             boxShadow:
               "0 25px 80px -30px rgba(0,0,0,0.6), 0 15px 40px -20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(148, 163, 184, 0.2)",
             minHeight: "500px",
           }}
         >
          {/* PROJECT BUTTONS - Professional & Clean Design */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 px-6 sm:px-8 pt-8 sm:pt-10">
            {PROJECTS.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                                     className={`
                     relative group overflow-hidden select-none 
                     px-6 sm:px-7 h-16 text-sm sm:text-base font-medium
                     transition-all duration-300 ease-out
                     min-w-[200px] max-w-[220px]
                     ${isActive 
                       ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/40' 
                       : 'bg-slate-700/80 text-slate-200 hover:text-blue-300 hover:bg-slate-600/80'
                     }
                     border border-slate-500/50 hover:border-blue-400/60
                     rounded-xl shadow-sm hover:shadow-lg
                     transform hover:-translate-y-0.5 active:translate-y-0
                   `}
                >
                  {/* Background gradient for active state */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl" />
                  )}
                  
                  {/* Content with proper layering */}
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <span className="font-semibold tracking-wide">{project.title}</span>
                  </div>
                  
                  {/* Subtle hover effect - bottom border animation */}
                  <div 
                    className={`
                      absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600
                      transition-all duration-300 ease-out rounded-full
                      ${isActive 
                        ? 'w-full opacity-100' 
                        : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }
                    `}
                  />
                  
                  {/* Active state indicator */}
                  {isActive && (
                    <div className="absolute top-3 right-3 w-2 h-2 bg-white rounded-full shadow-sm" />
                  )}
                  
                  {/* Subtle inner glow for active state */}
                  {isActive && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/20 to-blue-600/20" />
                  )}
                </button>
              );
            })}
          </div>

          {/* PROJECT DISPLAY AREA - Redesigned with right-side content */}
          <div className="px-6 sm:px-8 pb-8 sm:pb-10 pt-6 sm:pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                             {/* Image (left) - Professional & Elegant Design */}
               <div className="lg:col-span-7 order-2 lg:order-1">
                 <div className="relative group">
                   {/* Main image container with professional styling */}
                   <div className="relative w-full rounded-2xl overflow-hidden bg-slate-800/50">
                     {/* Subtle border and professional shadow */}
                     <div className="absolute inset-0 rounded-2xl border border-slate-400/40 shadow-2xl shadow-black/40" />
                     
                     {/* Image with proper aspect ratio */}
                     <div 
                       className="relative w-full overflow-hidden rounded-2xl"
                       style={{ aspectRatio: "16 / 9" }}
                     >
                                               <img
                          src={activeProject.imageSrc}
                          alt={activeProject.title}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Very soft, professional overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-900/3 opacity-0 group-hover:opacity-100 transition-all duration-1200 ease-out" />
                      </div>
                      
                      {/* Professional corner accent - very subtle */}
                      <div className="absolute top-6 right-6 w-1.5 h-1.5 bg-blue-500/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1200 ease-out transform scale-0 group-hover:scale-100" />
                      
                      {/* Bottom accent line - very soft */}
                      <div className="absolute bottom-6 left-6 w-16 h-px bg-gradient-to-r from-blue-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1200 ease-out transform -translate-x-4 group-hover:translate-x-0" />
                    </div>
                    
                                         {/* Professional info badge - clean and minimal */}
                     <div className="absolute -top-4 -left-4 bg-slate-800/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-xl shadow-black/40 border border-slate-600/50">
                       <div className="flex items-center gap-2.5">
                         <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                         <span className="text-xs font-medium text-slate-200 tracking-wide">Live Preview</span>
                       </div>
                     </div>
                    
                    {/* Tech stack indicator - professional styling */}
                    <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl px-4 py-2 shadow-xl shadow-slate-900/25 border border-slate-600/20">
                      <span className="text-xs font-semibold tracking-wide">n8n Workflow</span>
                    </div>
                    
                    {/* Very subtle inner glow for professional depth */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1200 ease-out" />
                 </div>
               </div>

              {/* Content (right) - Enhanced with more details */}
              <div className="lg:col-span-5 order-1 lg:order-2 text-left">
                <div className="space-y-6">
                  {/* Category and Complexity badges */}
                  <div className="flex flex-wrap gap-3">
                    <span 
                      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: "#E6F0FF", 
                        color: "#002D62",
                        border: "1px solid #B3D9FF"
                      }}
                    >
                      {activeProject.category}
                    </span>
                    <span 
                      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: "#F0F9FF", 
                        color: "#0369A1",
                        border: "1px solid #BAE6FD"
                      }}
                    >
                      {activeProject.complexity}
                    </span>
                  </div>

                                     {/* Project Title */}
                   <h3 
                     className="text-2xl sm:text-3xl font-bold leading-tight"
                     style={{ color: "#F1F5F9" }}
                   >
                     {activeProject.title}
                   </h3>

                   {/* Project Description */}
                   <p 
                     className="text-base sm:text-lg leading-relaxed"
                     style={{ color: "#CBD5E1" }}
                   >
                     {activeProject.description}
                   </p>

                                     {/* Features List */}
                   <div className="space-y-3">
                     <h4 className="text-sm font-semibold uppercase tracking-wide" style={{ color: "#60A5FA" }}>
                       Key Features
                     </h4>
                     <ul className="space-y-2">
                       <li className="flex items-start gap-3">
                         <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: "#60A5FA" }} />
                         <span className="text-sm" style={{ color: "#94A3B8" }}>
                           Real-time data synchronization
                         </span>
                       </li>
                       <li className="flex items-start gap-3">
                         <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: "#60A5FA" }} />
                         <span className="text-sm" style={{ color: "#94A3B8" }}>
                           Automated error handling
                         </span>
                       </li>
                       <li className="flex items-start gap-3">
                         <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: "#60A5FA" }} />
                         <span className="text-sm" style={{ color: "#60A5FA" }}>
                           Custom alert notifications
                         </span>
                       </li>
                     </ul>
                   </div>

                  {/* Quick Action Button */}
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 transform hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #002D62 0%, #1E40AF 100%)",
                      color: "#FFFFFF",
                      boxShadow: "0 10px 25px -5px rgba(0,45,98,0.4), 0 4px 6px -2px rgba(0,45,98,0.1)"
                    }}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: ENHANCED CTA BUTTON */}
        <div className="mt-12 sm:mt-16">
          <button
            type="button"
            className="group inline-flex items-center justify-center rounded-xl px-8 sm:px-10 h-14 text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #002D62 0%, #1E40AF 50%, #3B82F6 100%)",
              color: "#FFFFFF",
              boxShadow: "0 20px 40px -20px rgba(0,45,98,0.4), 0 10px 20px -10px rgba(0,0,0,0.2)"
            }}
          >
            <span className="mr-2">Automate your Business</span>
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>

             {/* Enhanced background elements */}
       <div className="absolute inset-0 -z-10 overflow-hidden">
         {/* Floating orbs with creative gradients */}
         <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-30 animate-pulse" style={{ 
           background: "radial-gradient(circle, #3B82F6 0%, #1E40AF 30%, #1E3A8A 60%, transparent 80%)",
           animationDuration: '4s'
         }} />
         <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-25 animate-pulse" style={{ 
           background: "radial-gradient(circle, #8B5CF6 0%, #7C3AED 30%, #6D28D9 60%, transparent 80%)",
           animationDuration: '6s'
         }} />
         <div className="absolute top-1/2 -right-20 w-40 h-40 rounded-full opacity-20 animate-pulse" style={{ 
           background: "radial-gradient(circle, #06B6D4 0%, #0891B2 30%, #0E7490 60%, transparent 80%)",
           animationDuration: '5s'
         }} />
         <div className="absolute top-1/3 -left-20 w-32 h-32 rounded-full opacity-15 animate-pulse" style={{ 
           background: "radial-gradient(circle, #10B981 0%, #059669 30%, #047857 60%, transparent 80%)",
           animationDuration: '7s'
         }} />
         
         {/* Subtle grid pattern overlay */}
         <div className="absolute inset-0 opacity-5" style={{
           backgroundImage: `radial-gradient(circle at 1px 1px, #60A5FA 1px, transparent 0)`,
           backgroundSize: '40px 40px'
         }} />
       </div>
    </section>
  );
}




