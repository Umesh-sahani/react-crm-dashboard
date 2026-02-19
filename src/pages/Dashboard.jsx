import {
  statsCards,
  revenueChartData,
  pipelineData,
  sourceDistribution,
  recentActivities,
  topDeals,
} from '../data/dashboard';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Activity,
  Target,
  Clock,
  UserPlus,
  Mail,
  PhoneCall,
  Calendar,
  FileText,
  Bell,
  ArrowUpRight,
  MoreHorizontal,
} from 'lucide-react';

const statIcons = { 'Total Leads': Users, 'Active Deals': Target, 'Revenue (PKR)': DollarSign, 'Conversion Rate': Activity };
const statGradients = {
  blue: 'from-blue-500 to-blue-600',
  emerald: 'from-emerald-500 to-teal-500',
  purple: 'from-purple-500 to-indigo-600',
  orange: 'from-orange-400 to-pink-500',
};

const activityIcons = { lead: UserPlus, deal: DollarSign, email: Mail, call: PhoneCall, meeting: Calendar, proposal: FileText, reminder: Bell, status: ArrowUpRight };
const activityColors = {
  lead: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
  deal: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400',
  email: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400',
  call: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400',
  meeting: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400',
  proposal: 'bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400',
  reminder: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/40 dark:text-yellow-400',
  status: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
};

// SVG Bar Chart
function BarChart({ data }) {
  const maxVal = Math.max(...data.map((d) => d.value));
  const barCount = data.length;
  const gap = 8;
  const barW = (400 - gap * (barCount + 1)) / barCount;

  return (
    <div className="w-full h-52 mt-2">
      <svg viewBox="0 0 400 220" className="w-full h-full">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1="0" y1={i * 45} x2="400" y2={i * 45} stroke="currentColor" strokeWidth="0.5" className="text-slate-100 dark:text-slate-700" />
            <text x="-2" y={i * 45 + 4} textAnchor="end" fontSize="8" className="fill-slate-400 hidden" />
          </g>
        ))}
        {/* Bars */}
        {data.map((d, i) => {
          const h = (d.value / maxVal) * 175;
          const x = gap + i * (barW + gap);
          return (
            <g key={i}>
              {/* Bar background */}
              <rect x={x} y={5} width={barW} height={180} rx="4" className="fill-slate-50 dark:fill-slate-800/30" />
              {/* Bar value */}
              <rect x={x} y={185 - h} width={barW} height={h} rx="4" className="fill-primary/80 hover:fill-primary transition-colors cursor-pointer" />
              {/* Value label on hover */}
              <text x={x + barW / 2} y={185 - h - 6} textAnchor="middle" fontSize="8" fontWeight="600" className="fill-slate-500 dark:fill-slate-400">
                {(d.value / 1000).toFixed(0)}K
              </text>
              {/* Month label */}
              <text x={x + barW / 2} y={205} textAnchor="middle" fontSize="9" fontWeight="500" className="fill-slate-400">
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// SVG Donut Chart
function DonutChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let cumulative = 0;
  const segments = data.map((d) => {
    const start = (cumulative / total) * 360;
    cumulative += d.value;
    return { ...d, startAngle: start, endAngle: (cumulative / total) * 360 };
  });
  const polar = (cx, cy, r, angle) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const arc = (cx, cy, r, s, e) => {
    const start = polar(cx, cy, r, e), end = polar(cx, cy, r, s);
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${e - s > 180 ? 1 : 0} 0 ${end.x} ${end.y}`;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 120 120" className="w-28 h-28">
        {segments.map((seg, i) => (
          <path key={i} d={arc(60, 60, 45, seg.startAngle, seg.endAngle)} fill="none" stroke={seg.color} strokeWidth="16" strokeLinecap="round" className="hover:opacity-80 transition-opacity cursor-pointer" />
        ))}
        <text x="60" y="56" textAnchor="middle" fontSize="16" fontWeight="700" className="fill-slate-800 dark:fill-white">{total}%</text>
        <text x="60" y="70" textAnchor="middle" fontSize="8" className="fill-slate-400">Total</text>
      </svg>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
            <span className="text-slate-500 dark:text-slate-400 truncate">{d.name}</span>
            <span className="text-slate-700 dark:text-slate-200 font-semibold ml-auto">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Funnel Chart
function FunnelChart({ data }) {
  const maxCount = Math.max(...data.map((d) => d.count));
  const total = data.reduce((sum, d) => sum + d.count, 0);
  return (
    <div className="space-y-2">
      {data.map((d) => (
        <div key={d.stage} className="flex items-center gap-3 group">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 w-20 text-right shrink-0 font-medium">{d.stage}</span>
          <div className="flex-1 h-7 bg-slate-100 dark:bg-slate-700/40 rounded-lg overflow-hidden">
            <div className="h-full rounded-lg flex items-center justify-between px-2.5 transition-all duration-500 group-hover:brightness-110" style={{ width: `${(d.count / maxCount) * 100}%`, backgroundColor: d.color }}>
              <span className="text-[10px] font-bold text-white">{d.count}</span>
              <span className="text-[9px] text-white/70">{((d.count / total) * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Probability Bar
function ProbabilityBar({ probability }) {
  const color = probability >= 80 ? 'bg-emerald-500' : probability >= 60 ? 'bg-blue-500' : probability >= 40 ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${probability}%` }} />
      </div>
      <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 w-8">{probability}%</span>
    </div>
  );
}

export default function Dashboard() {
  const stageBadge = { 'Negotiation': 'badge-negotiation', 'Proposal Sent': 'badge-proposal', 'Contacted': 'badge-contacted', 'Won': 'badge-won' };

  return (
    <div className="space-y-5">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsCards.map((stat) => {
          const Icon = statIcons[stat.label] || Activity;
          const gradient = statGradients[stat.color] || statGradients.blue;
          return (
            <div key={stat.label} className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
                  <Icon size={20} className="text-white" />
                </div>
                <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${stat.trend === 'up' ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400' : 'text-red-500 bg-red-50 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {stat.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">{stat.value}</p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium uppercase tracking-wide">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Revenue Overview</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Monthly revenue trend (PKR)</p>
            </div>
            <div className="flex gap-1 bg-slate-100 dark:bg-slate-700/50 rounded-lg p-0.5">
              {['6M', '1Y', 'All'].map((p, i) => (
                <button key={p} className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors ${i === 1 ? 'bg-white dark:bg-slate-600 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}>{p}</button>
              ))}
            </div>
          </div>
          <BarChart data={revenueChartData} />
        </div>

        {/* Source Distribution */}
        <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Lead Sources</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Distribution by source</p>
            </div>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
          <DonutChart data={sourceDistribution} />
        </div>
      </div>

      {/* Pipeline + Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pipeline Funnel */}
        <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Sales Pipeline</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Lead distribution by stage</p>
            </div>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
          <FunnelChart data={pipelineData} />
        </div>

        {/* Recent Activities */}
        <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Recent Activities</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Latest team actions</p>
            </div>
            <button className="text-[11px] text-primary hover:text-primary-dark font-bold transition-colors">View All →</button>
          </div>
          <div className="space-y-1 max-h-[280px] overflow-y-auto pr-1">
            {recentActivities.map((act) => {
              const Icon = activityIcons[act.type] || Activity;
              return (
                <div key={act.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors cursor-pointer">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activityColors[act.type]}`}>
                    <Icon size={14} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-slate-700 dark:text-slate-200">
                      <span className="font-semibold">{act.action}</span>
                      <span className="text-slate-400"> — {act.target}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-400 font-medium">{act.user}</span>
                      <span className="text-slate-300 dark:text-slate-600 text-[8px]">●</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-0.5"><Clock size={9} />{act.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Deals Table */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-dark-border flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Top Deals</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Highest value opportunities</p>
          </div>
          <button className="text-[11px] text-primary hover:text-primary-dark font-bold transition-colors">View All →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header">#</th>
                <th className="table-header">Company</th>
                <th className="table-header">Contact</th>
                <th className="table-header">Value</th>
                <th className="table-header">Stage</th>
                <th className="table-header">Probability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {topDeals.map((deal) => (
                <tr key={deal.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="table-cell text-slate-400 font-mono text-[11px]">{deal.id}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 dark:from-primary/30 dark:to-primary/10 flex items-center justify-center text-primary text-[10px] font-bold">
                        {deal.company.charAt(8)}
                      </div>
                      <span className="font-semibold text-slate-800 dark:text-white text-[13px]">{deal.company}</span>
                    </div>
                  </td>
                  <td className="table-cell text-slate-500 dark:text-slate-400 text-[13px]">{deal.contact}</td>
                  <td className="table-cell font-bold text-slate-800 dark:text-white text-[13px]">{deal.value}</td>
                  <td className="table-cell"><span className={`badge ${stageBadge[deal.stage] || 'badge-new'}`}>{deal.stage}</span></td>
                  <td className="table-cell"><ProbabilityBar probability={deal.probability} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
