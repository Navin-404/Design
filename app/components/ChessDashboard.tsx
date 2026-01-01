import { reportData } from '../data';
import { 
  Crown, Scroll, ArrowUpRight, Target, Shield, 
  Swords, LayoutGrid, ChevronRight, Activity, 
  BookOpen, MoreHorizontal
} from 'lucide-react';

// --- Luxury Components ---

// 1. The Strategy Card (Container)
const StrategyCard = ({ children, title, action, className = '' }: any) => (
  <div className={`flex flex-col bg-[#0F0F11] border border-[#222] relative group transition-all duration-500 hover:border-[#D4C4A8]/30 ${className}`}>
    {/* Header */}
    <div className="flex justify-between items-center p-6 border-b border-[#1A1A1E]">
      <h3 className="font-serif text-[#EAEAEA] text-lg tracking-wide">{title}</h3>
      {action && (
        <button className="text-[#555] hover:text-[#D4C4A8] transition-colors">
          {action}
        </button>
      )}
    </div>
    {/* Body */}
    <div className="p-6 flex-1 relative">
      {children}
      {/* Corner Accent (Gold Triangle) on Hover */}
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[6px] border-r-[6px] border-t-transparent border-r-[#D4C4A8] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  </div>
);

// 2. The Stat Display (Big Number)
const StatDisplay = ({ label, value, sub, icon: Icon, trend }: any) => (
  <div className="flex flex-col h-full justify-between">
    <div className="flex justify-between items-start">
      <div className="p-2 border border-[#222] bg-[#0A0A0A]">
        <Icon size={18} className="text-[#D4C4A8]" />
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-[10px] font-sans font-medium text-[#4B5563] bg-[#151518] px-2 py-1 uppercase tracking-widest">
          {trend}
        </span>
      )}
    </div>
    <div className="mt-6">
      <div className="text-4xl md:text-5xl font-serif text-[#EAEAEA] leading-none mb-2">{value}</div>
      <div className="text-xs text-[#666] font-sans font-medium uppercase tracking-[0.15em]">{label}</div>
    </div>
    {sub && <div className="mt-4 pt-4 border-t border-[#1A1A1E] text-xs text-[#555] font-sans">{sub}</div>}
  </div>
);

// 3. The Move List (Table Row)
const MoveRow = ({ rank, title, meta, value }: any) => (
  <div className="flex items-center justify-between py-4 border-b border-[#1A1A1E] hover:bg-[#151518] px-2 -mx-2 transition-colors cursor-pointer group">
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs text-[#444] w-6">{rank}.</span>
      <div>
        <div className="text-[#CCC] font-serif text-base group-hover:text-[#D4C4A8] transition-colors">{title}</div>
        <div className="text-[#555] text-[10px] font-sans uppercase tracking-wider mt-0.5">{meta}</div>
      </div>
    </div>
    <div className="text-right">
      <div className="text-[#EAEAEA] font-mono text-sm">{value}</div>
    </div>
  </div>
);

export default function ChessDashboard() {
  const totalVolume = reportData.questions.reduce((acc, q) => acc + parseInt(q.volume.replace(',', '')), 0);

  return (
    <div className="min-h-screen bg-[#050505] text-[#A1A1AA] font-sans p-4 md:p-12 flex justify-center">
      <div className="w-full max-w-[1400px]">
        
        {/* --- Header: Minimal & Sharp --- */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[#222] pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Crown size={20} className="text-[#D4C4A8]" strokeWidth={1.5} />
              <span className="text-[#444] text-[10px] font-bold uppercase tracking-[0.3em]">Grandmaster Edition</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif text-[#EAEAEA]">Strategy Report</h1>
          </div>
          
          <div className="flex gap-12 mt-8 md:mt-0">
             <div className="text-right">
                <div className="text-[#555] text-[10px] font-bold uppercase tracking-widest mb-1">Status</div>
                <div className="text-[#D4C4A8] font-serif text-xl flex items-center gap-2">
                   <span className="w-2 h-2 bg-[#D4C4A8] rounded-full animate-pulse"></span> Active Game
                </div>
             </div>
             <div className="text-right">
                <div className="text-[#555] text-[10px] font-bold uppercase tracking-widest mb-1">Player</div>
                <div className="text-[#EAEAEA] font-serif text-xl">Navin Kumar</div>
             </div>
          </div>
        </header>

        {/* --- Main Grid: The Board --- */}
        <div className="grid grid-cols-12 gap-px bg-[#222] border border-[#222]"> {/* Gap-px creates the grid lines */}
          
          {/* 1. Tactical Volume (Top Left) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-[#0F0F11] p-8">
            <StatDisplay 
              label="Tactical Volume" 
              value={totalVolume.toLocaleString()} 
              sub="Total search opportunity across missing lines."
              icon={Target}
              trend="+12.5% vs Prev"
            />
          </div>

          {/* 2. Positional Advantage (Top Mid) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-[#0F0F11] p-8">
            <StatDisplay 
              label="Development" 
              value={reportData.safePages.length} 
              sub="High authority pages ready for deployment."
              icon={Shield}
              trend="Solid Structure"
            />
          </div>

          {/* 3. Threats (Top Mid) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-[#0F0F11] p-8">
            <StatDisplay 
              label="Threats" 
              value={reportData.blockedTopics.length} 
              sub="Topics blocked by regulatory compliance."
              icon={Swords}
              trend="3 Blunders"
            />
          </div>

          {/* 4. Board Control (Top Right) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-[#0F0F11] p-8">
            <StatDisplay 
              label="Board Control" 
              value={reportData.surfaces.length} 
              sub="Active surfaces (Snippets, PAA, Panels)."
              icon={LayoutGrid}
              trend="Dominant"
            />
          </div>

          {/* 5. Analysis Table (Large Area) */}
          <div className="col-span-12 lg:col-span-8 bg-[#0F0F11] p-8 md:p-12 min-h-[500px]">
            <div className="flex justify-between items-baseline mb-12">
               <h2 className="font-serif text-3xl text-[#EAEAEA]">Opening Repertoire</h2>
               <div className="flex gap-2">
                  <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#050505] bg-[#D4C4A8] hover:bg-[#C4B498] transition-colors">Analyze</button>
                  <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#555] border border-[#333] hover:text-[#EAEAEA] transition-colors">Export PGN</button>
               </div>
            </div>

            {/* Column Headers */}
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#444] border-b border-[#222] pb-4 mb-2">
               <span>Variation / Category</span>
               <span>Evaluation (Vol)</span>
            </div>

            {/* Rows */}
            <div className="space-y-1">
              {reportData.questions.map((q, i) => (
                <MoveRow 
                  key={i}
                  rank={`1.${i+1}`}
                  title={q.title} 
                  meta={q.category} 
                  value={q.volume} 
                />
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
               <button className="text-[#555] hover:text-[#D4C4A8] transition-colors text-xs font-medium uppercase tracking-widest flex items-center gap-2">
                  View All Variations <ChevronRight size={14}/>
               </button>
            </div>
          </div>

          {/* 6. Sidebar / Evaluation (Right) */}
          <div className="col-span-12 lg:col-span-4 bg-[#0A0A0C] p-8 md:p-12 border-l border-[#222]">
            
            {/* Engine Eval */}
            <div className="mb-12">
               <h3 className="text-[#555] text-[10px] font-bold uppercase tracking-widest mb-4">Engine Eval</h3>
               <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-serif text-[#D4C4A8]">+2.4</span>
                  <span className="text-sm text-[#555] mb-1">Winning Advantage</span>
               </div>
               <div className="h-1 w-full bg-[#222] rounded-full overflow-hidden">
                  <div className="h-full bg-[#D4C4A8] w-[70%]"></div>
               </div>
            </div>

            {/* Best Moves List */}
            <div className="mb-12">
               <h3 className="text-[#555] text-[10px] font-bold uppercase tracking-widest mb-6">Candidate Moves</h3>
               <div className="space-y-6">
                  {reportData.safePages.map((p, i) => (
                     <div key={i} className="group cursor-pointer">
                        <div className="flex justify-between items-center mb-1">
                           <span className="text-[#CCC] font-serif text-lg group-hover:text-[#D4C4A8] transition-colors">{p.title}</span>
                           <ArrowUpRight size={14} className="text-[#333] group-hover:text-[#D4C4A8] transition-colors"/>
                        </div>
                        <div className="text-[10px] text-[#555] font-sans uppercase tracking-wider flex gap-3">
                           <span>Diff: {p.difficulty}</span>
                           <span className="w-px h-3 bg-[#333]"></span>
                           <span>Auth: {p.authority}</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* Tactics / Surfaces */}
            <div>
               <h3 className="text-[#555] text-[10px] font-bold uppercase tracking-widest mb-6">Board Presence</h3>
               <div className="grid grid-cols-2 gap-4">
                  {reportData.surfaces.map((s, i) => (
                     <div key={i} className="p-4 bg-[#111] border border-[#222] hover:border-[#D4C4A8]/50 transition-colors">
                        <div className="text-2xl font-serif text-[#EAEAEA] mb-1">{s.count}</div>
                        <div className="text-[9px] text-[#666] uppercase tracking-widest">{s.title.split(' ')[0]}</div>
                     </div>
                  ))}
               </div>
            </div>

          </div>
        </div>
        
        {/* Footer */}
        <footer className="mt-16 text-center text-[#333] text-[10px] font-bold uppercase tracking-[0.2em]">
           Grandmaster Analytics • 2025 • FIDE Standard
        </footer>

      </div>
    </div>
  );
}