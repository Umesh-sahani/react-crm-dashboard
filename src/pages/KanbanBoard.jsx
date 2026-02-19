import { useState } from 'react';
import { kanbanColumns, kanbanStats } from '../data/kanban';
import {
  Users,
  Activity,
  Trophy,
  DollarSign,
  Search,
  RefreshCw,
  User,
} from 'lucide-react';

const statCards = [
  { icon: Users, label: 'TOTAL LEADS', value: kanbanStats.totalLeads, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400' },
  { icon: Activity, label: 'ACTIVE PIPELINE', value: kanbanStats.activePipeline, color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-400' },
  { icon: Trophy, label: 'WON', value: kanbanStats.won, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { icon: DollarSign, label: 'TOTAL VALUE', value: kanbanStats.totalValue, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/30 dark:text-purple-400' },
];

function KanbanCard({ card }) {
  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-slate-200 dark:border-dark-border p-3.5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-slate-800 dark:text-white">{card.name}</h4>
        <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">{card.percentage}%</span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        {card.company}
      </p>
      <div className="flex flex-wrap gap-1 mb-3">
        {card.tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded text-[10px] font-medium">{tag}</span>
        ))}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{card.value}</span>
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <User size={12} />{card.agent}
        </span>
      </div>
    </div>
  );
}

export default function KanbanBoard() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className="text-lg">📋</span> Kanban Board
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-lg px-3 py-2 gap-2">
            <Search size={15} className="text-slate-400" />
            <input type="text" placeholder="Search leads..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-sm outline-none w-36 placeholder:text-slate-400 dark:text-white" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
              <p className="text-[11px] text-slate-400 uppercase tracking-wide font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {kanbanColumns.map((col) => (
          <div key={col.id} className="min-w-[260px] w-[260px] flex flex-col shrink-0">
            <div className={`${col.headerBg} ${col.headerText} rounded-t-lg px-4 py-2.5 flex items-center justify-between`}>
              <span className="text-xs font-bold tracking-wide">{col.title}</span>
              <span className={`${col.countBg} text-white text-[11px] font-bold min-w-[22px] h-[22px] rounded-full flex items-center justify-center px-1.5`}>
                {col.cards.length}
              </span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-t-0 border-slate-200 dark:border-dark-border rounded-b-lg p-2.5 space-y-2.5 flex-1 min-h-[200px]">
              {col.cards
                .filter((card) => !searchTerm || card.name.toLowerCase().includes(searchTerm.toLowerCase()) || card.company.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((card) => (<KanbanCard key={card.id} card={card} />))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
