import { reportData } from '../data';
import { 
  Search, Bell, Sun, Moon, RefreshCcw, Download, Share2, 
  MoreHorizontal, ArrowUpRight, Globe, Layers, AlertTriangle, FileText, 
  ChevronDown, ArrowUpDown, Copy, X, TrendingUp
} from 'lucide-react';
import { useState } from 'react';

// --- Helper Components for Glass Effect ---
const GlassCard = ({ children, className = '' }: any) => (
  <div className={`bg-[#1A1B23]/60 backdrop-blur-xl border border-white/5 rounded-[24px] p-6 relative overflow-hidden ${className}`}>
    {/* Subtle top light reflection */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    {children}
  </div>
);

const TabButton = ({ active, children }: any) => (
  <button className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all ${
    active 
      ? 'bg-white/10 text-white shadow-inner border border-white/5' 
      : 'text-white/40 hover:text-white hover:bg-white/5'
  }`}>
    {children}
  </button>
);

const MetricBox = ({ label, value, subValue }: any) => (
  <div>
    <div className="text-white/40 text-xs font-medium mb-2">{label}</div>
    <div className="text-white text-2xl font-semibold tracking-tight mb-1">{value}</div>
    {subValue && <div className="text-white/60 text-xs">{subValue}</div>}
  </div>
);

// --- Main Component ---
export default function GlassmorphismDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  
  // --- Data Calculations ---
  const totalVolume = reportData.questions.reduce((acc, q) => acc + parseInt(q.volume.replace(',', '')), 0);
  const avgDifficulty = "Medium"; // Simplified from data
  const safePageCount = reportData.safePages.length;
  const blockedCount = reportData.blockedTopics.length;

  return (
    <div className="min-h-screen bg-[#0D0E12] text-white font-inter p-4 md:p-8 flex justify-center items-center relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

      <div className="w-full max-w-[1280px] relative z-10">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-purple-500/20">AI</div>
            <div>
              <h1 className="text-xl font-semibold flex items-center gap-2">
                AI Visibility Report <ChevronDown size={16} className="text-white/40"/>
              </h1>
              <p className="text-white/40 text-xs mt-0.5 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Live Data Analysis
              </p>
            </div>
          </div>
          <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
            <X size={20} className="text-white/60" />
          </button>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* --- Left Column (Main Content) --- */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            
            {/* 1. Top Metrics & Tabs */}
            <GlassCard>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-lg font-medium text-white/80">Content Opportunities</h2>
                  <p className="text-white/40 text-xs mt-1">Based on current search landscape.</p>
                </div>
                <div className="bg-black/20 p-1 rounded-full flex">
                  {['Overview', 'Details', 'History'].map(tab => (
                    <TabButton key={tab} active={activeTab === tab} onClick={() => setActiveTab(tab)}>
                      {tab}
                    </TabButton>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <MetricBox label="Total Search Volume" value={totalVolume.toLocaleString()} subValue="Across all missing queries" />
                <MetricBox label="Avg. Difficulty" value={avgDifficulty} subValue="Implementation effort" />
                <MetricBox label="Safe Pages to Create" value={safePageCount} subValue="High authority potential" />
                <MetricBox label="Blocked Topics" value={blockedCount} subValue="Compliance restrictions" />
              </div>
            </GlassCard>

            {/* 2. Data Table & Chart Section */}
            <GlassCard className="p-0">
              {/* Table Header */}
              <div className="bg-white/5 p-6 border-b border-white/5">
                <div className="flex items-center gap-3 mb-1">
                   <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-sm shadow-lg shadow-purple-500/20">Q</div>
                   <h3 className="text-lg font-medium">Missing Content Queries</h3>
                </div>
                <p className="text-white/40 text-xs ml-11">Top questions your content doesn't rank for.</p>
              </div>

              {/* Table Content */}
              <div className="p-6">
                <div className="grid grid-cols-12 text-white/40 text-xs font-medium mb-4 px-4">
                  <div className="col-span-5">QUERY & CATEGORY</div>
                  <div className="col-span-3 text-right">VOLUME</div>
                  <div className="col-span-4 text-right">COMPETITORS</div>
                </div>
                
                <div className="space-y-2">
                  {reportData.questions.slice(0, 5).map((q, i) => (
                    <div key={i} className="grid grid-cols-12 items-center px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                      <div className="col-span-5">
                        <div className="font-medium text-sm truncate pr-4">{q.title}</div>
                        <div className="text-white/40 text-xs mt-0.5">{q.category}</div>
                      </div>
                      <div className="col-span-3 text-right font-medium font-mono">{q.volume}</div>
                      <div className="col-span-4 text-right flex justify-end items-center gap-1 font-mono">
                        {q.competitors}
                        <span className={`text-[10px] ${i < 2 ? 'text-red-400' : 'text-green-400'}`}>
                          {i < 2 ? '↑ High' : '↓ Low'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Chart Placeholder (Matching the image's style) */}
              <div className="h-[250px] relative mt-4 border-t border-white/5">
                 <div className="absolute top-4 left-6 flex gap-4">
                    <button className="px-3 py-1 bg-white/10 rounded-lg text-xs font-medium border border-white/5">Volume Trend</button>
                    <button className="px-3 py-1 text-white/40 hover:text-white rounded-lg text-xs font-medium transition-colors">Difficulty</button>
                 </div>
                 <div className="absolute top-4 right-6 flex gap-2 bg-black/20 p-1 rounded-lg">
                    {['1W', '1M', '3M'].map(t => <button key={t} className={`px-3 py-1 text-xs font-medium rounded-md ${t === '1W' ? 'bg-white/10' : 'text-white/40'}`}>{t}</button>)}
                 </div>
                 
                 {/* Simulated Chart Line */}
                 <svg className="absolute inset-0 w-full h-full overflow-visible top-[60px]" preserveAspectRatio="none">
                   <path d="M 0 150 L 100 150 L 120 40 L 140 150 L 200 150 L 220 100 L 250 150 L 300 150 L 350 130 L 400 150 L 500 150 L 550 170 L 600 150 L 700 150" 
                         fill="none" stroke="#34D399" strokeWidth="2" vectorEffect="non-scaling-stroke"
                         filter="drop-shadow(0px 4px 8px rgba(52, 211, 153, 0.3))"/>
                   <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(52, 211, 153, 0.2)"/>
                      <stop offset="100%" stopColor="rgba(52, 211, 153, 0)"/>
                   </linearGradient>
                   <path d="M 0 150 L 100 150 L 120 40 L 140 150 L 200 150 L 220 100 L 250 150 L 300 150 L 350 130 L 400 150 L 500 150 L 550 170 L 600 150 L 700 150 L 700 200 L 0 200 Z"
                         fill="url(#chartGrad)" stroke="none"/>
                 </svg>
              </div>
            </GlassCard>
          </div>

          {/* --- Right Column (Sidebar) --- */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* 1. Action Panel (Buy/Sell context adapted) */}
            <GlassCard>
              {/* Toggle */}
              <div className="bg-black/20 p-1 rounded-full flex mb-8">
                 <button className="flex-1 py-2.5 text-sm font-medium rounded-full bg-white/10 text-white shadow-inner border border-white/5">Analyze</button>
                 <button className="flex-1 py-2.5 text-sm font-medium rounded-full text-white/40 hover:text-white">Execute</button>
              </div>
              
              {/* Input Fields */}
              <div className="space-y-4 relative">
                {/* "From" Input */}
                <div className="bg-black/30 p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between mb-3">
                     <button className="flex items-center gap-2 font-medium bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors">
                        <Layers size={16} className="text-blue-400"/> Surface <ChevronDown size={14} className="text-white/40"/>
                     </button>
                     <input type="text" className="bg-transparent text-right font-mono text-2xl font-medium focus:outline-none w-1/2" placeholder="0" value={reportData.surfaces.length} readOnly/>
                  </div>
                  <div className="flex justify-between text-xs text-white/40">
                     <span>Type: AI-SEO</span>
                     <span>~{totalVolume.toLocaleString()} Vol.</span>
                  </div>
                </div>

                {/* Swap Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                   <button className="bg-[#1A1B23] p-2 rounded-full border border-white/10 shadow-xl hover:scale-105 transition-transform">
                      <ArrowUpDown size={16} className="text-white/60"/>
                   </button>
                </div>

                {/* "To" Input */}
                 <div className="bg-black/30 p-4 rounded-2xl border border-white/5">
                  <div className="flex justify-between mb-3">
                     <button className="flex items-center gap-2 font-medium bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors">
                        <FileText size={16} className="text-purple-400"/> Content <ChevronDown size={14} className="text-white/40"/>
                     </button>
                     <input type="text" className="bg-transparent text-right font-mono text-2xl font-medium focus:outline-none w-1/2" placeholder="0" value={safePageCount} readOnly/>
                  </div>
                  <div className="flex justify-between text-xs text-white/40">
                     <span>Type: Safe Pages</span>
                     <span className="text-green-400">High Authority</span>
                  </div>
                </div>
              </div>
              
              {/* Info Note */}
              <div className="mt-6 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                 <AlertTriangle size={18} className="text-red-400 shrink-0"/>
                 <p className="text-xs text-red-300 leading-relaxed">
                    <span className="font-bold">{blockedCount} Topics are blocked</span> due to regulatory compliance requirements. Focus on general wellness content instead.
                 </p>
              </div>
              
              {/* Action Button */}
              <button className="w-full mt-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-2xl font-bold text-lg shadow-lg shadow-purple-500/25 transition-all">
                 Generate Content Plan
              </button>
            </GlassCard>

            {/* 2. Summary Panel */}
            <GlassCard className="bg-[#1A1B23]/40">
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                     <span className="text-sm text-white/60">Projected Traffic (Monthly)</span>
                     <span className="text-xl font-bold font-mono">~45.2K</span>
                  </div>
                  <div className="flex justify-between items-end">
                     <span className="text-sm text-white/60 flex items-center gap-1"><TrendingUp size={14}/> Growth Potential</span>
                     <div className="text-right">
                        <div className="text-xl font-bold font-mono text-green-400">+12.5%</div>
                        <div className="text-xs text-white/40">vs. last month</div>
                     </div>
                  </div>
               </div>

               <div className="mt-6 pt-6 border-t border-white/5 space-y-3">
                  <div className="flex justify-between text-sm">
                     <span className="text-white/40 flex items-center gap-2">
                        <RefreshCcw size={14}/> Data Freshness
                     </span>
                     <span className="font-medium flex items-center gap-1">
                        Live <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                     </span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-white/40">Est. Implementation Time</span>
                     <span className="font-medium text-green-400">~2 Weeks</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-white/40">Market Difficulty</span>
                     <span className="font-medium">Medium (42%)</span>
                  </div>
               </div>
            </GlassCard>

          </div>
        </div>

      </div>
    </div>
  );
}