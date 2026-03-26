/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Flame, 
  Zap, 
  AlertTriangle, 
  TrendingUp, 
  Leaf, 
  Info, 
  HeartPulse, 
  GraduationCap,
  Globe,
  ArrowRight,
  Menu,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ShieldAlert,
  Lightbulb
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---

const SLIDES = [
  {
    id: 'intro',
    title: 'The 2022 Sri Lankan Economic Collapse',
    subtitle: 'The Death of Clean Cooking and the Return to Biomass',
    content: 'A case study on how global crises force a reversion to "dirty" fuels, threatening SDG 7 (Affordable and Clean Energy).',
    icon: <Globe className="w-16 h-16 text-energy-yellow" />,
    image: 'https://images.unsplash.com/photo-1586724237569-f3d021dd4c37?auto=format&fit=crop&q=80&w=1920',
    accent: 'energy-yellow',
  },
  {
    id: 'trigger',
    title: 'The Market Shock',
    subtitle: 'Foreign Exchange Depletion',
    content: 'A depletion of foreign exchange reserves meant the government could no longer afford to import Liquefied Petroleum Gas (LPG).',
    stats: [
      { label: 'Urban LPG Reliance', value: '90%+' },
      { label: 'Import Dependency', value: 'CRITICAL' },
      { label: 'Resilience Index', value: '0.24' }
    ],
    details: [
      { title: 'Supply Chain Collapse', desc: 'Over 90% of urban households and small businesses that relied on LPG suddenly found themselves without fuel.' },
      { title: 'Economic Paralysis', desc: 'The inability to import fuel led to a total halt in modern cooking energy distribution.' }
    ],
    image: 'https://images.unsplash.com/photo-1624396963238-df0e461b39c0?auto=format&fit=crop&q=80&w=1920',
    accent: 'crisis-red',
  },
  {
    id: 'resilience',
    title: 'Resilience Index: 0.24',
    subtitle: 'Vulnerability Assessment',
    content: 'The 0.24/1.00 score reflects a system with zero domestic buffers and total reliance on global supply chains.',
    metrics: [
      { label: 'Domestic Sourcing', value: '15%', desc: 'Minimal local production capability', icon: <Globe className="w-4 h-4" />, color: '#FF4D4D' },
      { label: 'Storage Buffer', value: '20%', desc: 'Strategic reserves depleted', icon: <ShieldAlert className="w-4 h-4" />, color: '#FF4D4D' },
      { label: 'Alt. Fuel Access', value: '30%', desc: 'Limited clean alternatives', icon: <Zap className="w-4 h-4" />, color: '#FFD700' },
      { label: 'Financial Stability', value: '10%', desc: 'Forex reserves at zero', icon: <AlertTriangle className="w-4 h-4" />, color: '#FF4D4D' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bbbda546697c?auto=format&fit=crop&q=80&w=1920',
    accent: 'crisis-red',
  },
  {
    id: 'regression',
    title: 'The Great Regression',
    subtitle: 'Return to Biomass',
    content: 'Much of the population was forced to revert to firewood and biomass, undoing decades of progress in clean cooking.',
    activities: [
      { title: 'Firewood Scarcity', desc: 'Urban dwellers foraging in parks and public spaces.', icon: <Leaf className="w-6 h-6" /> },
      { title: 'Indoor Pollution', desc: 'Cooking on balconies with open fires in high-rise apartments.', icon: <AlertTriangle className="w-6 h-6" /> },
      { title: 'Gender Burden', desc: 'Women spending 4+ hours daily collecting and preparing fuel.', icon: <HeartPulse className="w-6 h-6" /> }
    ],
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920',
    accent: 'energy-yellow',
  },
  {
    id: 'innovation',
    title: 'Crisis Adaptation',
    subtitle: 'Innovation in Scarcity',
    details: [
      { title: 'QR Fuel Rationing', desc: 'A digital system to manage limited supplies and prevent hoarding.' },
      { title: 'Improved Stoves', desc: 'Mass adoption of "Anagi" stoves to increase firewood efficiency.' },
      { title: 'Community Kitchens', desc: 'Large-scale firewood kitchens run by religious organizations.' }
    ],
    image: 'https://images.unsplash.com/photo-1495556650867-99590cea3657?auto=format&fit=crop&q=80&w=1920',
    accent: 'clean-green',
  },
  {
    id: 'future',
    title: 'Building Resilience',
    subtitle: 'The Path Forward',
    plans: [
      { title: 'Mannar Basin Gas', desc: 'Exploring domestic offshore natural gas for energy security.' },
      { title: 'Electric Cooking', desc: 'Incentivizing rooftop solar and induction for urban areas.' },
      { title: 'Biogas Units', desc: 'Decentralized household biogas for kitchen waste management.' }
    ],
    image: 'https://images.unsplash.com/photo-1466611653911-95282fc3656b?auto=format&fit=crop&q=80&w=1920',
    accent: 'clean-green',
  },
  {
    id: 'impact',
    title: 'SDG Regression',
    subtitle: 'The Human Cost',
    impacts: [
      { 
        goal: 'SDG 3: Health', 
        desc: 'Severe respiratory issues from indoor smoke in urban settings.',
        icon: <HeartPulse className="w-8 h-8 text-crisis-red" />
      },
      { 
        goal: 'SDG 4: Education', 
        desc: 'Midday meal programs halted; nutrition and attendance dropped.',
        icon: <GraduationCap className="w-8 h-8 text-energy-yellow" />
      }
    ],
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920',
    accent: 'crisis-red',
  },
  {
    id: 'conclusion',
    title: 'A Fragile Luxury',
    subtitle: 'Lessons from the Collapse',
    content: 'The Sri Lankan crisis shows that without financial stability, "Clean Energy" is the first thing to vanish.',
    summary: 'When the transition to clean fuels is built entirely on imports, it remains a fragile luxury rather than a guaranteed right.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920',
    accent: 'energy-yellow',
  },
  {
    id: 'opinion',
    title: 'The Karnataka Link',
    subtitle: 'Urban Biogas & Circularity',
    content: 'In Karnataka, organic waste from Bengaluru hotels could be converted into Compressed Biogas (CBG).',
    insight: 'If we used our own waste to fuel our own stoves, global supply chain disruptions wouldn\'t matter. Decentralized biogas is the most "circular" way to meet SDG 7.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1920',
    accent: 'clean-green',
  },
  {
    id: 'reference',
    title: 'References',
    subtitle: 'Data Sources & Further Reading',
    links: [
      { title: 'World Bank Report', desc: 'Sri Lanka: Managing the Energy Transition amidst an Economic Crisis', url: 'https://www.worldbank.org' },
      { title: 'UNDP Analysis', desc: 'The Impact of the Economic Crisis on Energy Poverty', url: 'https://www.undp.org' }
    ],
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1920',
    accent: 'energy-yellow',
  }
];

const DATA_CHART = [
  { name: 'Pre-Crisis', lpg: 90, biomass: 10 },
  { name: 'Peak Crisis', lpg: 5, biomass: 95 },
  { name: 'Recovery', lpg: 60, biomass: 40 },
];

const RADAR_DATA = [
  { subject: 'Domestic Sourcing', A: 15, fullMark: 100 },
  { subject: 'Storage Buffer', A: 20, fullMark: 100 },
  { subject: 'Alt. Fuel Access', A: 30, fullMark: 100 },
  { subject: 'Financial Stability', A: 10, fullMark: 100 },
  { subject: 'Grid Resilience', A: 45, fullMark: 100 },
];

// --- Components ---

const BackgroundAtmosphere = ({ accent }: { accent: string }) => {
  const colors: Record<string, string> = {
    'energy-yellow': 'rgba(255, 215, 0, 0.08)',
    'crisis-red': 'rgba(255, 77, 77, 0.08)',
    'clean-green': 'rgba(46, 204, 113, 0.08)',
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] blur-[150px] rounded-full"
        style={{ backgroundColor: colors[accent] || colors['energy-yellow'] }}
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[70%] blur-[150px] rounded-full opacity-50"
        style={{ backgroundColor: colors[accent] || colors['energy-yellow'] }}
      />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] brightness-100 contrast-150" />
    </div>
  );
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slide: any = SLIDES[currentSlide];

  return (
    <div className="h-screen w-screen flex flex-col bg-deep-bg font-sans selection:bg-energy-yellow/30 relative overflow-hidden">
      <BackgroundAtmosphere accent={slide.accent} />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full px-8 py-6 flex justify-between items-center z-50 mix-blend-difference">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-energy-yellow rounded-full flex items-center justify-center">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <span className="font-display text-xl uppercase tracking-tighter">SDG 7 Case Study</span>
        </div>
        
        <div className="flex items-center gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-50 hidden md:block">Sri Lanka 2022</span>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Progress Indicator (Vertical) */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
        {SLIDES.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={cn(
              "w-1 transition-all duration-500 rounded-full",
              currentSlide === i ? "h-12 bg-energy-yellow" : "h-4 bg-white/10 hover:bg-white/30"
            )}
          />
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div 
            key={slide.id}
            initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col lg:flex-row"
          >
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
              <motion.img 
                key={slide.image}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 0.15 }}
                transition={{ duration: 2, ease: "easeOut" }}
                src={slide.image} 
                alt="" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-deep-bg via-deep-bg/90 to-transparent" />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col lg:flex-row items-center px-8 md:px-24 py-12 gap-12">
              {/* Text Side */}
              <div className="flex-1 space-y-6 max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 glass-panel bg-white/10 border-white/20 animate-float">
                      {slide.icon || <Info className="w-16 h-16 text-energy-yellow" />}
                    </div>
                    <div className="h-[1px] w-12 bg-white/20" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">Phase 0{currentSlide + 1}</span>
                  </div>

                  <h1 className="text-5xl md:text-7xl font-display uppercase leading-[0.85] tracking-tighter mb-6">
                    {slide.title}
                  </h1>
                  
                  <h2 className="text-xl md:text-2xl font-display font-light text-energy-yellow/60 mb-4 tracking-wide">
                    {slide.subtitle}
                  </h2>
                  
                  {slide.content && (
                    <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light max-w-2xl">
                      {slide.content}
                    </p>
                  )}
                </motion.div>

                {/* Dynamic Components */}
                <div className="pt-4">
                  {slide.stats && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {slide.stats.map((stat: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-6 flex flex-col items-center justify-center text-center group hover:bg-white/5 transition-all"
                        >
                          <div className="text-4xl font-display text-energy-yellow mb-2 group-hover:scale-110 transition-transform">{stat.value}</div>
                          <div className="text-[10px] font-mono tracking-[0.3em] opacity-30 uppercase">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.metrics && (
                    <div className="grid grid-cols-1 gap-4">
                      {slide.metrics.map((metric: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-4 flex items-center justify-between group border-l-4"
                          style={{ borderLeftColor: metric.color || '#FFD700' }}
                        >
                          <div className="flex items-center gap-6">
                            <div className="p-3 rounded-xl bg-white/5 text-white/40 group-hover:text-white transition-colors">
                              {metric.icon}
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-lg uppercase tracking-tight">{metric.label}</h3>
                              <p className="text-white/30 text-xs">{metric.desc}</p>
                            </div>
                          </div>
                          <div className="text-2xl font-display" style={{ color: metric.color || '#FFD700' }}>{metric.value}</div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.details && (
                    <div className="grid grid-cols-1 gap-4">
                      {slide.details.map((detail: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="flex gap-4 items-start group"
                        >
                          <div className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center font-mono text-sm text-white/30 group-hover:border-energy-yellow/50 transition-colors shrink-0">
                            0{i + 1}
                          </div>
                          <div className="space-y-2">
                            <h3 className="font-display font-bold text-xl uppercase tracking-tight text-white/80">{detail.title}</h3>
                            <p className="text-white/40 text-base leading-relaxed">{detail.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.activities && (
                    <div className="grid grid-cols-1 gap-4">
                      {slide.activities.map((act: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-6 flex items-start gap-6 hover:bg-white/10 transition-colors"
                        >
                          <div className="p-3 rounded-2xl bg-white/5 text-energy-yellow">
                            {act.icon}
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-lg uppercase tracking-tight">{act.title}</h3>
                            <p className="text-white/40 text-sm">{act.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.plans && (
                    <div className="grid grid-cols-1 gap-4">
                      {slide.plans.map((plan: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-6 border-l-4 border-clean-green flex items-center gap-6"
                        >
                          <div className="w-12 h-12 rounded-full bg-clean-green/10 flex items-center justify-center text-clean-green font-mono">
                            {i + 1}
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-lg uppercase">{plan.title}</h3>
                            <p className="text-white/50 text-sm">{plan.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.impacts && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {slide.impacts.map((imp: any, i: number) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-8 relative overflow-hidden group border-t-4"
                          style={{ borderTopColor: i === 0 ? '#FF4D4D' : '#FFD700' }}
                        >
                          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                            {imp.icon}
                          </div>
                          <h3 className="font-display text-2xl mb-4">{imp.goal}</h3>
                          <p className="text-white/50 leading-relaxed text-sm">{imp.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {slide.summary && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 }}
                      className="p-10 glass-panel bg-energy-yellow/5 border-energy-yellow/20 relative"
                    >
                      <div className="absolute -top-4 -left-4 text-6xl text-energy-yellow/20 font-display">"</div>
                      <p className="text-xl font-display font-light italic text-energy-yellow/80 leading-relaxed">
                        {slide.summary}
                      </p>
                    </motion.div>
                  )}

                  {slide.insight && (
                    <motion.div 
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="glass-panel p-10 border-r-8 border-clean-green text-right"
                    >
                      <h3 className="text-clean-green font-mono text-[10px] uppercase tracking-[0.5em] mb-6">Strategic Imperative</h3>
                      <p className="text-3xl font-display uppercase leading-none tracking-tighter">
                        {slide.insight}
                      </p>
                    </motion.div>
                  )}

                  {slide.links && (
                    <div className="space-y-4">
                      {slide.links.map((link: any, i: number) => (
                        <motion.a 
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="glass-panel p-6 flex items-center justify-between hover:bg-white/10 transition-colors group"
                        >
                          <div>
                            <h3 className="font-display font-bold text-lg">{link.title}</h3>
                            <p className="text-white/40 text-sm">{link.desc}</p>
                          </div>
                          <ExternalLink className="w-5 h-5 text-energy-yellow group-hover:scale-110 transition-transform" />
                        </motion.a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Visual Side */}
              <div className="hidden lg:flex flex-1 justify-center items-center perspective-1000">
                <motion.div
                  initial={{ opacity: 0, rotateY: 20, x: 50 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="w-full max-w-lg aspect-[4/5] glass-panel p-8 flex flex-col relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl" />
                  
                  {/* Slide Specific Visuals */}
                  {slide.id === 'trigger' && (
                    <div className="h-full flex flex-col">
                      <h3 className="font-display text-2xl mb-4 text-white/40">Energy Transition Shock</h3>
                      <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={DATA_CHART} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" stroke="#666" fontSize={10} width={80} />
                            <Tooltip 
                              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                              contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '12px' }}
                            />
                            <Bar dataKey="lpg" fill="#FFD700" radius={[0, 4, 4, 0]} />
                            <Bar dataKey="biomass" fill="#FF4D4D" radius={[0, 4, 4, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-8 flex justify-between font-mono text-[10px] text-white/20">
                        <span>LPG (CLEAN)</span>
                        <span>BIOMASS (DIRTY)</span>
                      </div>
                    </div>
                  )}

                  {slide.id === 'resilience' && (
                    <div className="h-full flex flex-col">
                      <h3 className="font-display text-2xl mb-4 text-white/40">Systemic Vulnerability</h3>
                      <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                            <PolarGrid stroke="#333" />
                            <PolarAngleAxis dataKey="subject" stroke="#666" fontSize={10} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#333" />
                            <Radar
                              name="Resilience"
                              dataKey="A"
                              stroke="#FF4D4D"
                              fill="#FF4D4D"
                              fillOpacity={0.6}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-4 text-center">
                        <div className="text-5xl font-display text-crisis-red">0.24</div>
                        <div className="text-[10px] font-mono tracking-[0.4em] opacity-30 uppercase">Resilience Index</div>
                      </div>
                    </div>
                  )}

                  {slide.id === 'regression' && (
                    <div className="h-full flex flex-col items-center justify-center space-y-6">
                      <div className="relative">
                        <motion.div 
                          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                          transition={{ duration: 4, repeat: Infinity }}
                          className="absolute inset-0 bg-crisis-red/20 blur-3xl rounded-full"
                        />
                        <Flame className="w-32 h-32 text-crisis-red relative z-10" />
                      </div>
                      <div className="text-center space-y-4">
                        <div className="text-5xl font-display text-crisis-red">DE-CLEANING</div>
                        <div className="text-xs font-mono tracking-[0.4em] opacity-30 uppercase">The Biomass Trap</div>
                      </div>
                    </div>
                  )}

                  {slide.id === 'impact' && (
                    <div className="h-full flex flex-col items-center justify-center space-y-6">
                      <div className="flex gap-6">
                        <div className="w-28 h-28 glass-panel flex flex-col items-center justify-center gap-3 border-crisis-red/30">
                          <HeartPulse className="w-10 h-10 text-crisis-red" />
                          <span className="text-[10px] font-mono">SDG 3</span>
                        </div>
                        <div className="w-28 h-28 glass-panel flex flex-col items-center justify-center gap-3 border-energy-yellow/30">
                          <GraduationCap className="w-10 h-10 text-energy-yellow" />
                          <span className="text-[10px] font-mono">SDG 4</span>
                        </div>
                      </div>
                      <div className="text-center space-y-4">
                        <div className="text-5xl font-display text-crisis-red">REGRESSION</div>
                        <div className="text-xs font-mono tracking-[0.4em] opacity-30 uppercase">Human Capital Loss</div>
                      </div>
                    </div>
                  )}

                  {slide.id === 'opinion' && (
                    <div className="h-full flex flex-col items-center justify-center space-y-4">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="relative w-56 h-56 flex items-center justify-center"
                      >
                        <div className="absolute inset-0 border-2 border-dashed border-clean-green/30 rounded-full" />
                        <Leaf className="w-20 h-20 text-clean-green" />
                      </motion.div>
                      <div className="text-center">
                        <div className="text-5xl font-display text-clean-green">CIRCULARITY</div>
                        <div className="text-xs font-mono tracking-[0.4em] opacity-30 uppercase">Urban Biogas (CBG)</div>
                      </div>
                    </div>
                  )}

                  {/* Default Visuals */}
                  {!['trigger', 'resilience', 'regression', 'impact', 'opinion'].includes(slide.id) && (
                    <div className="h-full flex flex-col items-center justify-center relative">
                      <div className="text-9xl mb-8 opacity-20 group-hover:opacity-40 transition-opacity">
                        {slide.icon || <Info className="w-16 h-16" />}
                      </div>
                      <div className="w-full h-[1px] bg-white/10 my-8" />
                      <div className="text-center space-y-4">
                        <div className="text-xs font-mono tracking-[0.5em] text-white/20 uppercase">Strategic Analysis</div>
                        <div className="text-5xl font-display uppercase tracking-tighter">{slide.title}</div>
                        <div className="text-energy-yellow text-xl font-mono">SDG 7 INDICATOR</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full px-8 py-8 flex justify-between items-end z-50">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              className="w-14 h-14 glass-panel flex items-center justify-center hover:bg-white/10 transition-all active:scale-90 disabled:opacity-20"
              disabled={currentSlide === 0}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-14 h-14 glass-panel bg-energy-yellow text-black flex items-center justify-center hover:bg-white transition-all active:scale-90"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-end gap-4">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">Next Up</div>
              <div className="text-sm font-display font-bold uppercase tracking-tight">{SLIDES[(currentSlide + 1) % SLIDES.length].title}</div>
            </div>
            <div className="w-12 h-12 glass-panel flex items-center justify-center text-xs font-mono">
              {currentSlide + 1}
            </div>
          </div>
        </div>
      </nav>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[100] bg-deep-bg/95 backdrop-blur-3xl p-12 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display text-4xl">CASE STUDY INDEX</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-4 glass-panel">
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto w-full overflow-y-auto pb-12">
              {SLIDES.map((s, i) => (
                <button 
                  key={s.id}
                  onClick={() => { setCurrentSlide(i); setIsMenuOpen(false); }}
                  className="group flex flex-col gap-2 text-left p-6 glass-panel hover:bg-white/5 transition-colors"
                >
                  <span className="font-mono text-xs text-energy-yellow">0{i + 1}</span>
                  <span className="font-display text-2xl uppercase tracking-tighter group-hover:text-energy-yellow transition-colors">{s.title}</span>
                  <span className="text-[10px] font-display text-white/40 uppercase tracking-widest">{s.subtitle}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
