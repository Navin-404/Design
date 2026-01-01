import { reportData } from '../data';
import { 
  Calendar, CheckSquare, MessageSquare, PieChart, Settings, 
  Clock, Paperclip, ChevronRight, MoreHorizontal, Share, Maximize2, X, Eye, Download,
  CheckCircle2, AlertCircle, FileText, Ban, Layers, Search // <--- Added Search here
} from 'lucide-react';

const PriorityPill = ({ level }: { level: string }) => {
  const styles = level === 'High' 
    ? "bg-[#FFE4E6] text-[#F43F5E]" 
    : level === 'Medium'
    ? "bg-[#E0E7FF] text-[#6366F1]"
    : "bg-[#DCFCE7] text-[#22C55E]";
  
  return (
    <span className={`${styles} text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide`}>
      {level} Priority
    </span>
  );
};

export default function CleanLightDashboard() {
  const featuredPage = reportData.safePages[2]; // "Organic Gardening Methods"

  return (
    <div className="min-h-screen bg-[#F3E8FF] p-4 md:p-8 font-inter flex items-center justify-center">
      {/* Main App Container */}
      <div className="w-full max-w-[1400px] h-[850px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex">
        
        {/* 1. Icon Sidebar */}
        <aside className="w-[80px] border-r border-gray-100 flex flex-col items-center py-8 gap-8 bg-white z-20">
          <div className="font-bold text-2xl font-serif italic">AI</div>
          
          <nav className="flex flex-col gap-6 w-full items-center">
            <button className="p-3 text-gray-400 hover:text-black"><PieChart size={20} /></button>
            <button className="p-3 bg-black text-white rounded-[14px] shadow-lg"><FileText size={20} /></button>
            <button className="p-3 text-gray-400 hover:text-black relative">
               <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-red-500 rounded-full"></div>
               <MessageSquare size={20} />
            </button>
            <button className="p-3 text-gray-400 hover:text-black"><CheckSquare size={20} /></button>
            <button className="p-3 text-gray-400 hover:text-black"><Layers size={20} /></button>
          </nav>

          <div className="mt-auto flex flex-col gap-6">
             <button className="p-3 text-gray-400 hover:text-black"><Settings size={20} /></button>
             <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xs">NK</div>
          </div>
        </aside>

        {/* 2. List View (Master) */}
        <div className="w-[400px] bg-white border-r border-gray-100 flex flex-col p-8 overflow-y-auto scrollbar-thin">
           <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Content Plan</h2>
              <div className="flex gap-2 p-1 bg-gray-50 rounded-lg inline-flex">
                 <button className="px-4 py-1.5 bg-white text-black text-xs font-bold rounded-md shadow-sm">Safe Pages</button>
                 <button className="px-4 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-100 rounded-md">Blocked</button>
                 <button className="px-4 py-1.5 text-gray-500 text-xs font-medium hover:bg-gray-100 rounded-md">Archive</button>
              </div>
           </div>

           <div className="space-y-8">
              {/* TODO Section: Safe Pages */}
              <div>
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">TO CREATE <span className="bg-gray-100 text-gray-600 px-1.5 rounded ml-1">{reportData.safePages.length}</span></h3>
                 <div className="space-y-4">
                    {reportData.safePages.map((page, i) => (
                        <div key={i} className={`p-5 rounded-[20px] bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow cursor-pointer ${i === 0 ? 'ring-2 ring-purple-100' : ''}`}>
                            <h4 className="font-semibold text-gray-800 text-sm mb-2 leading-snug">{page.title}</h4>
                            <PriorityPill level={page.priority} />
                            <div className="flex items-center gap-4 mt-4 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1"><Layers size={12}/> Diff: {page.difficulty}</span>
                                <span className="flex items-center gap-1"><CheckCircle2 size={12}/> Auth: {page.authority}</span>
                            </div>
                        </div>
                    ))}
                 </div>
              </div>

              {/* In Progress: Blocked Topics */}
              <div>
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">BLOCKED / REVIEW <span className="bg-gray-100 text-gray-600 px-1.5 rounded ml-1">{reportData.blockedTopics.length}</span></h3>
                 <div className="space-y-4">
                    {reportData.blockedTopics.slice(0, 2).map((topic, i) => (
                        <div key={i} className="p-5 rounded-[20px] bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer opacity-80 hover:opacity-100">
                            <h4 className="font-semibold text-gray-800 text-sm mb-2 leading-snug">{topic.title}</h4>
                            <span className="bg-red-50 text-red-600 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">Blocked</span>
                            <div className="flex items-center gap-4 mt-4 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1"><Ban size={12}/> Compliance Issue</span>
                            </div>
                        </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* 3. Detail View (Right) */}
        <div className="flex-1 bg-white p-10 flex flex-col h-full overflow-y-auto">
           {/* Detail Header Toolbar */}
           <div className="flex justify-between items-center mb-8 text-gray-500">
              <div className="flex gap-4">
                 <button className="flex items-center gap-2 text-sm font-medium hover:text-black"><Share size={16} /> Share</button>
                 <button className="flex items-center gap-2 text-sm font-medium hover:text-black"><Maximize2 size={16} /> Expand</button>
                 <button><MoreHorizontal size={16} /></button>
              </div>
              <button><X size={20} /></button>
           </div>

           {/* Content */}
           <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-2">
                 <FileText size={14} /> Content Draft
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                 {featuredPage.title}
              </h1>
              
              <div className="flex items-center gap-3 mb-8">
                 <PriorityPill level={featuredPage.priority} />
                 <span className="text-xs font-medium text-gray-500 flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-md">
                    <Clock size={12} /> Target: Q1 2024
                 </span>
              </div>

              {/* Time Tracker Pill -> Difficulty Meter */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#FDF2F8] to-[#EBE9FE] rounded-2xl mb-8 border border-purple-50">
                 <div className="flex items-center gap-3">
                    <div className="bg-black text-white p-2 rounded-lg">
                       <Layers size={16} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">Implementation Difficulty</span>
                 </div>
                 <span className="text-xl font-bold text-gray-900 tabular-nums">{featuredPage.difficulty}</span>
              </div>

              {/* Description */}
              <div className="mb-8">
                 <h3 className="font-bold text-gray-900 mb-2">Slug Path</h3>
                 <p className="text-gray-600 text-sm leading-relaxed mb-4 font-mono bg-gray-50 p-2 rounded border border-gray-100">
                    {featuredPage.path}
                 </p>
                 <h3 className="font-bold text-gray-900 mb-2">Strategy Note</h3>
                 <p className="text-gray-600 text-sm leading-relaxed">
                    This topic has high authority potential. Focus on creating comprehensive guides that can capture "Featured Snippet" opportunities.
                 </p>
              </div>

              {/* Attachments -> Related Queries */}
              <div className="mb-8">
                 <h3 className="font-bold text-gray-900 mb-4">Related Missing Queries</h3>
                 <div className="space-y-3">
                    {reportData.questions.slice(0, 2).map((q, i) => (
                        <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group border border-gray-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-[#FFEDD5] text-[#F97316] p-2 rounded-lg"><Search size={18} /></div>
                                <div>
                                    <div className="text-sm font-bold text-gray-800 line-clamp-1">{q.title}</div>
                                    <div className="text-xs text-gray-400 flex items-center gap-1">Vol: {q.volume}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                 </div>
              </div>
              
              {/* Comments Section */}
              <div>
                  <div className="flex gap-6 border-b border-gray-100 mb-4 pb-2">
                     <button className="text-sm font-bold text-black border-b-2 border-black pb-2 -mb-2.5">AI Insights</button>
                     <button className="text-sm font-medium text-gray-400 pb-2">History</button>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">AI</div>
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-bold text-gray-900">System Bot</span>
                              <span className="text-[10px] text-gray-400">• Automated</span>
                           </div>
                           <p className="text-sm text-gray-600">Competitor density is low for this topic. Recommend immediate action.</p>
                        </div>
                     </div>

                     <div className="mt-4">
                        <input type="text" placeholder="Add a note..." className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors" />
                     </div>
                  </div>
              </div>

           </div>
        </div>
      </div>
    </div>
  );
}