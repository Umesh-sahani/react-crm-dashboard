import { useState, useMemo } from 'react';
import { calendarEvents, calendarLegend } from '../data/calendar';
import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const eventColors = {
  activity: 'bg-blue-500',
  task: 'bg-green-500',
  overdue: 'bg-red-500',
  completed: 'bg-gray-400',
};

const eventTextColors = {
  activity: 'text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/30',
  task: 'text-green-700 bg-green-50 dark:text-green-300 dark:bg-green-900/30',
  overdue: 'text-red-700 bg-red-50 dark:text-red-300 dark:bg-red-900/30',
  completed: 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-800',
};

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(1);
  const [currentYear, setCurrentYear] = useState(2026);

  const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDay = new Date(currentYear, currentMonth, 1).getDay();

  const calendarGrid = useMemo(() => {
    const cells = [];
    for (let i = 0; i < startDay; i++) cells.push({ day: null, events: [] });
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, events: calendarEvents.filter((e) => e.date === d) });
    }
    return cells;
  }, [currentMonth, currentYear, startDay, daysInMonth]);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1); }
    else setCurrentMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1); }
    else setCurrentMonth((m) => m + 1);
  };
  const goToToday = () => { setCurrentMonth(1); setCurrentYear(2026); };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className="text-lg">📅</span> Calendar
        </h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border overflow-hidden">
        {/* Month Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-dark-border gap-3">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">📅</span>
            {monthName} {currentYear}
          </h3>
          <div className="flex items-center gap-2">
            <button onClick={goToToday} className="px-3 py-1.5 bg-slate-800 dark:bg-slate-600 text-white text-xs font-medium rounded-md hover:bg-slate-700 dark:hover:bg-slate-500 transition-colors">Today</button>
            <button onClick={prevMonth} className="w-8 h-8 rounded-md border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <ChevronLeft size={16} className="text-slate-500 dark:text-slate-400" />
            </button>
            <button onClick={nextMonth} className="w-8 h-8 rounded-md border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <ChevronRight size={16} className="text-slate-500 dark:text-slate-400" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-slate-800/40">
          {calendarLegend.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm">
              <span className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="text-slate-600 dark:text-slate-300 font-medium">{item.count}</span>
              <span className="text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-slate-200 dark:border-dark-border">
          {DAYS.map((day) => (
            <div key={day} className="px-1 sm:px-3 py-2.5 text-center text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-800/30 border-r border-slate-100 dark:border-slate-700/50 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {calendarGrid.map((cell, i) => (
            <div key={i} className={`min-h-[80px] sm:min-h-[110px] p-1 sm:p-1.5 border-r border-b border-slate-100 dark:border-slate-700/50 last:border-r-0 ${cell.day ? 'hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors' : 'bg-slate-50/50 dark:bg-slate-800/20'}`}>
              {cell.day && (
                <>
                  <span className={`inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[10px] sm:text-xs font-semibold mb-1 ${cell.day === 15 ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors'}`}>{cell.day}</span>
                  <div className="space-y-0.5">
                    {cell.events.slice(0, 3).map((ev, j) => (
                      <div key={j} className={`flex items-center gap-1 px-1 sm:px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-medium truncate ${eventTextColors[ev.type]}`}>
                        <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full shrink-0 ${eventColors[ev.type]}`} />
                        <span className="truncate hidden sm:inline">{ev.title}</span>
                      </div>
                    ))}
                    {cell.events.length > 3 && (
                      <p className="text-[8px] sm:text-[10px] text-slate-400 pl-1">+{cell.events.length - 3} more</p>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
