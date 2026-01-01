import { reportData } from '../data';
import { 
  TrendingUp, Search, Bell, Sun, Moon, RefreshCcw, Download, Share2, 
  MoreHorizontal, ArrowUpRight, Globe, Layers, AlertTriangle, FileText 
} from 'lucide-react';

export default function ModernDashboard() {
  // Calculate total potential volume
  const totalVolume = reportData.questions.reduce((acc, q) => acc + parseInt(q.volume.replace(',', '')), 0);

  return (
    <div className="min-h-screen bg-[#E3E3E3] text-[#111111] font-sans p-4 md:p-8 font-inter">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Top Navigation Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex items-center gap-8 overflow-x-auto w-full md:w-auto no-scrollbar">
            <div className="bg-[#111111] p-2 rounded-xl text-white">
              <span className="font-bold text-xl tracking-tighter">AI</span> 
            </div>
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-500 whitespace-nowrap">
              <button className="px-5 py-2 bg-[#FF4F5B] text-white rounded-full shadow-lg shadow-red-500/30">Overview</button>
              <button className="hover:text-black transition-colors">Content Gaps</button>
              <button className="hover:text-black transition-colors">Surfaces</button>
              <button className="hover:text-black transition-colors">Competitors</button>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-[#EBEBEB] p-1 rounded-full flex gap-1 border border-gray-300">
              <div className="p-1.5 bg-white rounded-full shadow-sm"><Sun size={14} /></div>
              <div className="p-1.5 text-gray-400"><Moon size={14} /></div>
            </div>
            <button className="p-2.5 bg-white rounded-full border border-gray-300 text-gray-600 shadow-sm relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
             <div className="w-10 h-10 bg-gray-900 rounded-full overflow-hidden border-2 border-white shadow-sm flex items-center justify-center text-white font-bold">
                 NK
             </div>
          </div>
        </div>

        {/* Title Row */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button className="p-3 bg-black text-white rounded-full"><Search size={20} /></button>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1A1A1A]">Visibility Dashboard</h1>
          </div>
          <div className="flex gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium">
               Refresh <RefreshCcw size={14} />
             </button>
             <button className="p-2.5 bg-black text-white rounded-full"><Download size={18} /></button>
             <button className="p-2.5 bg-black text-white rounded-full"><Share2 size={18} /></button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          
          {/* Left Column: Metrics & Charts */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            
            {/* Overview Card */}
            <div className="bg-gradient-to-br from-[#2C2C2E] to-[#1C1C1E] p-6 rounded-[32px] text-white shadow-xl relative overflow-hidden min-h-[220px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-white/60 mb-6 font-medium">Potential Impact</h3>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div>
                   <div className="text-3xl font-medium mb-1">{totalVolume.toLocaleString()}</div>
                   <div className="text-[10px] text-green-400 flex items-center gap-1">↑ 12.5% <span className="text-white/40">Total Volume</span></div>
                </div>
                 <div>
                   <div className="text-3xl font-medium mb-1">{reportData.questions.length}</div>
                   <div className="text-[10px] text-red-400 flex items-center gap-1">↓ 5 <span className="text-white/40">Missing Queries</span></div>
                </div>
              </div>
            </div>

            {/* Small Metric Cards Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#8E8E93] bg-opacity-20 p-6 rounded-[32px] relative group overflow-hidden hover:bg-[#1A1A1A] hover:text-white transition-all duration-300">
                 <div className="flex justify-between items-start mb-8">
                    <span className="font-medium text-lg leading-tight">Safe Pages</span>
                    <div className="p-2 bg-black text-white rounded-full text-xs transform -rotate-45">➜</div>
                 </div>
                 <div className="text-3xl font-medium mb-2">{reportData.safePages.length}</div>
                 <div className="text-xs text-green-600 font-bold">High Authority</div>
              </div>
              
              <div className="bg-[#8E8E93] bg-opacity-20 p-6 rounded-[32px] relative group overflow-hidden hover:bg-[#1A1A1A] hover:text-white transition-all duration-300">
                 <div className="flex justify-between items-start mb-8">
                    <span className="font-medium text-lg leading-tight">Blocked</span>
                    <div className="p-2 bg-black text-white rounded-full text-xs transform -rotate-45">➜</div>
                 </div>
                 <div className="text-3xl font-medium mb-2">{reportData.blockedTopics.length}</div>
                 <div className="text-xs text-red-600 font-bold">Compliance Issues</div>
              </div>
            </div>

            {/* Spend by Category Table (Dark) -> now Questions Table */}
            <div className="bg-[#1C1C1E] p-6 rounded-[32px] text-white">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-medium">Missing Content Queries</h3>
                <button className="text-xs text-gray-400 hover:text-white">View All</button>
              </div>
              <table className="w-full text-sm">
                <thead>
                   <tr className="text-xs text-gray-500 border-b border-gray-800">
                      <th className="pb-3 text-left font-normal">QUERY</th>
                      <th className="pb-3 text-right font-normal">VOL</th>
                      <th className="pb-3 text-right font-normal">COMP</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {reportData.questions.slice(0, 5).map((q, i) => (
                     <tr key={i}>
                        <td className="py-4 font-medium pr-2">
                            <div className="line-clamp-1">{q.title}</div>
                            <div className="text-[10px] text-gray-500">{q.category}</div>
                        </td>
                        <td className="py-4 text-right whitespace-nowrap">{q.volume}</td>
                        <td className="py-4 text-right">
                           {q.competitors}
                        </td>
                     </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          {/* Right Column: Visualizations */}
          <div className="col-span-12 lg:col-span-8 grid grid-rows-[auto_1fr] gap-6">
            
            {/* Map Area -> Replaced with AI Surfaces Visualization */}
            <div className="bg-[#D4D4D4] rounded-[32px] h-[300px] relative overflow-hidden flex items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-t from-[#E3E3E3] to-transparent"></div>
               
               {/* Surface Bubbles */}
               {reportData.surfaces.map((s, i) => (
                   <div key={i} 
                        className={`absolute bg-white/80 backdrop-blur px-5 py-3 rounded-2xl shadow-xl text-sm transition-transform hover:scale-105 cursor-pointer
                        ${i === 0 ? 'top-1/4 left-1/4' : i === 1 ? 'top-1/3 right-1/4' : 'bottom-1/3 left-1/3'}`}>
                      <div className="font-bold flex items-center gap-2">
                          <Layers size={14} className={i === 0 ? "text-blue-500" : i === 1 ? "text-purple-500" : "text-orange-500"}/>
                          {s.title}
                      </div>
                      <div className="text-gray-500 text-xs mt-1">{s.count} Opportunities</div>
                   </div>
               ))}

               {/* Key Insight Card Overlay */}
               <div className="absolute bottom-6 right-6 bg-gradient-to-br from-[#4b4b4b] to-[#2e2e2e] p-5 rounded-[24px] text-white w-72 shadow-2xl">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <div className="text-sm opacity-60">Top Surface</div>
                        <div className="font-medium text-green-400">People Also Ask</div>
                     </div>
                     <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-[10px]">↗</div>
                  </div>
                  <div className="text-xs text-gray-300 leading-relaxed">
                     Detailed content addressing related questions is required to capture these 29 opportunities.
                  </div>
               </div>
            </div>

            {/* Keyword Trends Chart */}
            <div className="bg-[#1C1C1E] p-8 rounded-[32px] text-white flex flex-col justify-between">
                <div className="flex justify-between items-center mb-4">
                   <h3 className="text-lg font-medium">Search Volume Trends</h3>
                   <div className="bg-black/30 rounded-lg p-1 flex text-xs">
                      <span className="px-3 py-1 bg-gray-700 rounded text-white font-bold">Monthly</span>
                   </div>
                </div>
                
                <div className="h-48 flex items-end gap-4 relative">
                   {/* Bars representing volume */}
                   {[65, 50, 75, 90, 85, 95, 80].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-gray-700/50 to-gray-600/50 rounded-t-sm relative group" style={{ height: `${h}%` }}>
                         <div className="absolute top-0 w-full h-[1px] bg-white/20"></div>
                      </div>
                   ))}
                   {/* Line Chart Overlay */}
                   <svg className="absolute inset-0 w-full h-full overflow-visible">
                      <path d="M 20 100 L 80 120 L 140 90 L 200 60 L 260 70 L 320 40 L 380 60" fill="none" stroke="#FF4F5B" strokeWidth="2" />
                   </svg>
                </div>
                
                {/* Promo Banner */}
                <div className="mt-6 bg-gradient-to-r from-[#591E24] to-[#381518] rounded-[24px] p-4 flex justify-between items-center border border-red-900/30">
                   <div className="text-sm">
                      <span className="text-red-200">3 Topics are currently blocked by compliance filters.</span>
                   </div>
                   <button className="bg-black text-white px-5 py-2 rounded-full text-xs font-bold border border-gray-800">Review</button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}