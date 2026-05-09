/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit3, Eye, Download, Code2, PanelLeftClose, PanelRightClose } from 'lucide-react';

const CELL = 80;

type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  imageGradient: string;
};

type PortfolioData = {
  headerLeft: string;
  headerRight: string;
  heroTechTop: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  heroTechBottom: string;
  footerLeft: string;
  footerRight: string;
  navItems: string[];
  projects: Project[];
};

const defaultData: PortfolioData = {
  headerLeft: "SUBODH AMIN / INTERIOR & COMPUTATIONAL DESIGN",
  headerRight: "PORTFOLIO — 2024.0",
  heroTechTop: "BASED_IN_MUMBAI // BORN_1997",
  heroTitleLine1: "SUBODH",
  heroTitleLine2: "AMIN",
  heroDescription: "AN INTERIOR DESIGNER AND COMPUTATIONAL DESIGNER DEDICATED TO BLENDING AESTHETICS WITH SYSTEMATIC LOGIC. I CREATE SPACES THAT HARMONIOUSLY COEXIST BETWEEN FUNCTIONALITY AND VISUAL STIMULATION.",
  heroTechBottom: "SANJAY_PURI_ARCHITECTS_ACTIVE",
  footerLeft: "SYSTEMATIC RECONSTRUCTION OF SPATIAL LOGIC",
  footerRight: "© 2024 SUBODH AMIN",
  navItems: ["PROJECTS", "EXPERIENCE", "AWARDS", "CONTACT"],
  projects: [
    { id: '1', title: 'Oye Kake', category: 'Spatial Installation', year: '2020', imageGradient: 'from-orange-200 to-rose-300' },
    { id: '2', title: 'Soch Office', category: 'Computational Design', year: '2021', imageGradient: 'from-blue-200 to-indigo-300' },
    { id: '3', title: 'The Skāp Spirit', category: 'Art Installation', year: '2018', imageGradient: 'from-pink-200 to-indigo-400' },
    { id: '4', title: 'Vibrant Infra', category: 'Spatial Ceiling', year: '2024', imageGradient: 'from-yellow-100 to-amber-200' },
    { id: '5', title: 'Saka Light', category: 'Lighting Design', year: '2022', imageGradient: 'from-neutral-100 to-neutral-300' },
    { id: '6', title: 'Vidyashankara', category: 'Parametricism', year: '2019', imageGradient: 'from-emerald-100 to-teal-200' },
  ]
};

// Editable wrapper handles raw text switching between normal and builder mode
const EditableField = ({ 
  value, 
  onChange, 
  isEditing, 
  className = '', 
  style = {},
  multiline = false
}: {
  value: string;
  onChange: (val: string) => void;
  isEditing: boolean;
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
}) => {
  const Tag = multiline ? 'div' : 'span';
  
  return (
    <Tag
      contentEditable={isEditing}
      suppressContentEditableWarning
      onBlur={(e: React.FocusEvent<HTMLElement>) => onChange(e.currentTarget.innerText || '')}
      className={`transition-colors duration-200 ${
        isEditing 
          ? 'outline-dashed outline-1 outline-indigo-500/50 bg-indigo-500/10 hover:bg-indigo-500/20 cursor-text px-1 -mx-1 rounded' 
          : 'outline-none cursor-default'
      } ${className}`}
      style={style}
    >
      {value}
    </Tag>
  );
};

export default function App() {
  const [data, setData] = useState<PortfolioData>(defaultData);
  const [isEditing, setIsEditing] = useState(false);
  const [accentColor, setAccentColor] = useState('#4f46e5');

  const updateField = (key: keyof PortfolioData, val: any) => {
    setData(prev => ({ ...prev, [key]: val }));
  };

  const updateNavItem = (index: number, val: string) => {
    const newItems = [...data.navItems];
    newItems[index] = val;
    updateField('navItems', newItems);
  };

  const updateProject = (id: string, field: keyof Project, val: string) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, [field]: val } : p)
    }));
  };

  const handleExport = () => {
    const exportData = JSON.stringify(data, null, 2);
    alert(`Current Configuration:\n\n${exportData}\n\n(In a real app, this would save to a database or download a JSON file)`);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-slate-800 relative font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
         
      {/* Dynamic Blue Marker line on the Right */}
      <motion.div 
        className="fixed top-0 right-0 w-1 z-20"
        style={{ height: CELL * 2, backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}80` }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
      />

      {/* --- TOP HEADER (FIXED) --- */}
      <motion.div 
        className="fixed top-0 left-0 w-full flex items-center justify-between z-30 bg-white/10 backdrop-blur-md border-b border-white/20"
        style={{ height: CELL, paddingLeft: CELL, paddingRight: CELL }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <EditableField 
          value={data.headerLeft} 
          onChange={(val) => updateField('headerLeft', val)}
          isEditing={isEditing}
          className="font-sans text-[10px] tracking-widest font-bold uppercase whitespace-nowrap text-slate-500"
        />
        <EditableField 
          value={data.headerRight} 
          onChange={(val) => updateField('headerRight', val)}
          isEditing={isEditing}
          className="font-sans text-[10px] tracking-widest font-bold uppercase whitespace-nowrap pr-[40px] md:pr-[80px] text-slate-500"
        />
      </motion.div>

      {/* --- RIGHT SIDEBAR NAVIGATION (FIXED) --- */}
      <div 
        className="fixed right-0 flex flex-col border-l border-white/50 bg-white/40 backdrop-blur-xl z-20 hidden md:flex"
        style={{ top: CELL, width: CELL, height: `calc(100vh - ${CELL * 2}px)` }}
      >
        <AnimatePresence>
          {data.navItems.map((item, idx) => (
            <motion.div 
              key={idx}
              className="border-b border-white/50 flex-1 flex items-center justify-center hover:bg-white/60 transition-colors cursor-pointer group"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + (idx * 0.1), duration: 0.5 }}
            >
              <EditableField
                value={item}
                onChange={(val) => updateNavItem(idx, val)}
                isEditing={isEditing}
                className="vertical-text font-black text-[10px] tracking-[0.2em] uppercase text-slate-400 group-hover:text-indigo-600 transition-colors"
                style={{ transform: 'rotate(180deg)' }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* --- MAIN SCROLL CONTENT --- */}
      <main className="flex-1 w-full relative">
        
        {/* HERO SECTION */}
        <section className="min-h-screen w-full relative flex flex-col" style={{ padding: CELL }}>
          {/* Title Block */}
          <motion.div 
            className="flex flex-col z-10 max-w-[90vw] mt-[10vh]"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <EditableField 
              value={data.heroTechTop} 
              onChange={(val) => updateField('heroTechTop', val)}
              isEditing={isEditing}
              className="font-mono text-[10px] tracking-[0.25em] uppercase mb-[20vh] md:mb-[5vh] font-semibold"
              style={{ color: accentColor }}
            />
            
            <EditableField 
              value={data.heroTitleLine1} 
              onChange={(val) => updateField('heroTitleLine1', val)}
              isEditing={isEditing}
              className="font-serif font-light uppercase tracking-tight text-slate-800"
              style={{ fontSize: 'min(10vw, 100px)', lineHeight: '0.85' }}
            />
            
            <EditableField 
              value={data.heroTitleLine2} 
              onChange={(val) => updateField('heroTitleLine2', val)}
              isEditing={isEditing}
              className="font-serif font-light uppercase tracking-tight text-slate-800"
              style={{ fontSize: 'min(10vw, 100px)', lineHeight: '0.85' }}
            />
          </motion.div>

          {/* Description Block */}
          <motion.div 
            className="mt-auto flex flex-col items-end self-end max-w-[480px] pb-[10vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <EditableField 
              value={data.heroDescription} 
              onChange={(val) => updateField('heroDescription', val)}
              isEditing={isEditing}
              multiline
              className="font-sans text-[11px] md:text-sm leading-[1.8] tracking-[0.1em] uppercase text-slate-500 text-right mb-12"
            />

            <EditableField 
              value={data.heroTechBottom} 
              onChange={(val) => updateField('heroTechBottom', val)}
              isEditing={isEditing}
              className="font-mono text-[10px] tracking-[0.25em] uppercase text-right font-semibold"
              style={{ color: accentColor }}
            />
          </motion.div>
        </section>

        {/* PROJECTS SHOWCASE SECTION */}
        <section 
          id="projects" 
          className="min-h-screen w-full relative bg-white/20 backdrop-blur-sm border-t border-white/50"
          style={{ padding: `${CELL}px`, paddingRight: `calc(${CELL}px + 80px)` }}
        >
          <div className="flex justify-between items-baseline mb-16 px-4">
            <h2 className="text-4xl font-serif tracking-tight font-light text-slate-900 italic">Project Showcase</h2>
            <div className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase">Scroll to explore // {data.projects.length} Entries</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4 pb-32">
            {data.projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.7 }}
              >
                <div className="aspect-[4/3] bg-slate-100 rounded-sm mb-6 relative overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-500 ring-1 ring-black/5">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.imageGradient} opacity-80 group-hover:scale-110 transition-transform duration-700`}></div>
                  <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute bottom-4 left-4 text-[9px] font-mono text-slate-500/70 tracking-widest uppercase">DOC_REF_{project.id.padStart(3, '0')}.PNG</div>
                  <div className="absolute top-4 right-4 text-[9px] font-mono text-slate-400/50">40.7128° N, 74.0060° W</div>
                </div>
                
                <div className="flex justify-between items-start border-b border-slate-200 pb-4">
                  <div className="flex flex-col">
                    <EditableField 
                      value={project.title}
                      onChange={(val) => updateProject(project.id, 'title', val)}
                      isEditing={isEditing}
                      className="text-2xl font-serif italic text-slate-900 group-hover:text-indigo-600 transition-colors"
                    />
                    <EditableField 
                      value={project.category}
                      onChange={(val) => updateProject(project.id, 'category', val)}
                      isEditing={isEditing}
                      className="text-[10px] text-slate-400 uppercase tracking-widest mt-1"
                    />
                  </div>
                  <EditableField 
                    value={project.year}
                    onChange={(val) => updateProject(project.id, 'year', val)}
                    isEditing={isEditing}
                    className="text-[10px] font-mono text-slate-400 mt-2"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      {/* --- BOTTOM FOOTER (FIXED) --- */}
      <motion.div 
        className="fixed bottom-0 left-0 w-full flex flex-col md:flex-row items-center justify-between z-30 bg-white/40 backdrop-blur-xl border-t border-white/50"
        style={{ height: CELL, paddingLeft: CELL, paddingRight: CELL }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <EditableField 
          value={data.footerLeft} 
          onChange={(val) => updateField('footerLeft', val)}
          isEditing={isEditing}
          className="font-sans text-[10px] tracking-widest font-bold uppercase whitespace-normal md:whitespace-nowrap w-full text-center md:text-left pt-2 md:pt-0 text-slate-500"
        />
        <EditableField 
          value={data.footerRight} 
          onChange={(val) => updateField('footerRight', val)}
          isEditing={isEditing}
          className="font-sans text-[10px] tracking-widest font-bold uppercase whitespace-nowrap pr-0 md:pr-[80px] text-slate-500"
        />
      </motion.div>

      {/* --- BUILDER TOOLBAR --- */}
      <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2">
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 shadow-sm ${
            isEditing 
              ? 'bg-indigo-600 text-white shadow-md' 
              : 'bg-white/60 text-slate-700 border border-white/50 hover:bg-white/80 backdrop-blur-xl'
          }`}
        >
          {isEditing ? <Eye size={16} /> : <Edit3 size={16} />}
          {isEditing ? 'Preview Data' : 'Builder Mode'}
        </button>

        <AnimatePresence>
          {isEditing && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2"
            >
              <div className="flex bg-white/60 backdrop-blur-xl border border-white/50 h-full px-2 rounded-lg items-center shadow-sm">
                {['#4f46e5', '#ec4899', '#10b981', '#f43f5e'].map(color => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color)}
                    className="w-6 h-6 m-1 rounded-full border border-black/10 transition-transform hover:scale-110"
                    style={{ backgroundColor: color, transform: color === accentColor ? 'scale(1.2)' : '' }}
                    aria-label={`Set accent to ${color}`}
                  />
                ))}
              </div>
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:shadow-md transition-all backdrop-blur-xl"
              >
                <Download size={16} />
                Export
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
