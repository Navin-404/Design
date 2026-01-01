import { reportData } from '../data';
import { TrendingUp, TrendingDown, Minus, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

const MetricCard = ({ label, value, trend, status }: any) => {
  const trendColor = status === 'positive' ? 'text-emerald-400' : status === 'negative' ? 'text-rose-400' : 'text-gray-400';
  const TrendIcon = status === 'positive' ? TrendingUp : status === 'negative' ? TrendingDown : Minus;

  return (
    <div className="bg-[#1A1C28] p-5 rounded-2xl border border-white/5 flex flex-col justify-between relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div>
        <h3 className="text-white/60 text-xs uppercase tracking-wider font-medium mb-1">{label}</h3>
        <div className="text-3xl font-bold text-white mt-1">{value}</div>
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium mt-3 ${trendColor}`}>
        <TrendIcon size={16} />
        <span>{trend}</span>
      </div>
    </div>
  );
};

const ListItem = ({ title, subtitle, rightElement, icon: Icon, iconColor }: any) => (
  <div className="flex items-center justify-between p-4 bg-[#1A1C28]/50 border border-white/5 rounded-xl hover:bg-[#1A1C28] transition-colors">
    <div className="flex items-center gap-3">
      {/* Dynamic class construction requires safelisting or full strings. Using inline style or explicit mapping is safer in production, simplified here */}
      <div className={`p-2 rounded-full bg-opacity-10 ${iconColor === 'purple' ? 'bg-purple-500 text-purple-400' : 'bg-emerald-500 text-emerald-400'}`}>
        <Icon size={18} />
      </div>
      <div>
        <h4 className="text-white font-medium text-sm">{title}</h4>
        <p className="text-white/50 text-xs mt-0.5">{subtitle}</p>
      </div>
    </div>
    {rightElement}
  </div>
);

export default function DarkCryptoDashboard() {
  return (
    <div className="min-h-screen bg-[#0F111A] text-white font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 pt-16 md:pt-0">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
            AI Visibility Gap Report
          </h1>
          <p className="text-white/60 mt-2">Your content's performance in the AI-driven search landscape.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Metrics & Main List */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 gap-4">
              {reportData.metrics.map((m, i) => (
                <MetricCard key={i} {...m} />
              ))}
            </div>

            <div className="bg-[#1A1C28] p-6 rounded-3xl border border-white/5">
              <h2 className="text-lg font-semibold mb-6 flex items-center justify-between">
                <span>AI Questions Missing Your Content</span>
                <span className="text-xs px-2 py-1 bg-rose-500/10 text-rose-400 rounded-full">{reportData.questions.length} total</span>
              </h2>
              <div className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
                {reportData.questions.map((q, i) => (
                  <ListItem
                    key={i}
                    icon={HelpCircle}
                    iconColor="purple"
                    title={q.title}
                    subtitle={`${q.category} • Vol: ${q.volume}`}
                    rightElement={
                      <div className="text-right">
                        <div className="text-white/80 text-sm font-medium">{q.competitors} Comp.</div>
                        <div className="text-rose-400 text-xs">0 Pages</div>
                      </div>
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Actionable Items */}
          <div className="space-y-8">
            <div className="bg-[#1A1C28] p-6 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>
              <h2 className="text-lg font-semibold mb-6 relative z-10">Safe Pages to Create</h2>
              <div className="space-y-3 relative z-10">
                {reportData.safePages.map((p, i) => (
                  <ListItem
                    key={i}
                    icon={CheckCircle}
                    iconColor="emerald"
                    title={p.title}
                    subtitle={`Diff: ${p.difficulty} • Auth: ${p.authority}`}
                    rightElement={
                      <span className="px-2 py-1 text-xs font-medium bg-cyan-500/10 text-cyan-400 rounded-md border border-cyan-500/20">
                        {p.priority} Priority
                      </span>
                    }
                  />
                ))}
              </div>
            </div>

            <div className="bg-[#1A1C28] p-6 rounded-3xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-rose-500 to-orange-500"></div>
              <h2 className="text-lg font-semibold mb-6">Blocked Topics</h2>
              <div className="space-y-4">
                {reportData.blockedTopics.map((t, i) => (
                  <div key={i} className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl">
                    <div className="flex items-start gap-3 mb-2">
                      <XCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
                      <h4 className="text-white font-medium text-sm">{t.title}</h4>
                    </div>
                    <p className="text-white/60 text-xs pl-8 mb-2">{t.reason}</p>
                    <div className="text-xs pl-8 text-cyan-400">
                      <span className="text-white/40">Try: </span>{t.alternative}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section - Surfaces */}
         <div className="mt-8 bg-[#1A1C28] p-6 rounded-3xl border border-white/5">
          <h2 className="text-lg font-semibold mb-6">Expected AI-SEO Surfaces</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reportData.surfaces.map((s, i) => (
              <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-purple-400 mb-2">{s.count}</div>
                <h4 className="text-white font-medium mb-2">{s.title}</h4>
                <p className="text-white/60 text-sm mb-3">{s.desc}</p>
                <div className="text-xs text-white/40 bg-black/20 px-3 py-2 rounded-lg w-full">
                  <span className="font-medium text-white/60 block mb-1">Requirement:</span> {s.req}
                </div>
              </div>
            ))}
          </div>
         </div>

      </div>
    </div>
  );
}