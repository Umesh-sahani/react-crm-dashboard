import { useState, useMemo } from 'react';
import { leadsData } from '../data/leads';
import Modal from '../components/Modal';
import Swal from 'sweetalert2';
import {
  Search,
  Plus,
  FileSpreadsheet,
  FileText,
  Printer,
  ChevronUp,
  ChevronDown,
  Eye,
  Edit2,
  Trash2,
  Mail,
  Phone,
  XCircle,
} from 'lucide-react';

const statusBadge = {
  New: 'badge-new',
  Contacted: 'badge-contacted',
  Qualified: 'badge-qualified',
  'Proposal Sent': 'badge-proposal',
  Negotiation: 'badge-negotiation',
  Won: 'badge-won',
  Lost: 'badge-lost',
};

const priorityBadge = {
  High: 'priority-high',
  Medium: 'priority-medium',
  Low: 'priority-low',
};

const allStatuses = ['All Status', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];
const allPriorities = ['All Priority', 'High', 'Medium', 'Low'];
const allSources = ['All Sources', 'Website', 'WhatsApp', 'Google Ads', 'Cold Call', 'Social Media', 'Trade Show', 'Referral', 'LinkedIn', 'Email Campaign'];
const allAgents = ['All Users', 'Agent 1', 'Agent 2', 'Agent 3', 'Manager 1'];

const inputClass = 'w-full border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm outline-none focus:border-primary bg-white dark:bg-slate-700 dark:text-white transition-colors';

export default function Leads() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [priorityFilter, setPriorityFilter] = useState('All Priority');
  const [sourceFilter, setSourceFilter] = useState('All Sources');
  const [agentFilter, setAgentFilter] = useState('All Users');
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    let data = [...leadsData];
    if (statusFilter !== 'All Status') data = data.filter((l) => l.status === statusFilter);
    if (priorityFilter !== 'All Priority') data = data.filter((l) => l.priority === priorityFilter);
    if (sourceFilter !== 'All Sources') data = data.filter((l) => l.source === sourceFilter);
    if (agentFilter !== 'All Users') data = data.filter((l) => l.assignedTo === agentFilter);
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q) ||
          l.id.toLowerCase().includes(q)
      );
    }
    if (sortField) {
      data.sort((a, b) => {
        const av = a[sortField] || '';
        const bv = b[sortField] || '';
        if (av < bv) return sortDir === 'asc' ? -1 : 1;
        if (av > bv) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return data;
  }, [search, statusFilter, priorityFilter, sourceFilter, agentFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / entriesPerPage);
  const paginated = filtered.slice((currentPage - 1) * entriesPerPage, currentPage * entriesPerPage);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const SortIcon = ({ field }) => (
    <span className="inline-flex flex-col ml-1 -space-y-1">
      <ChevronUp size={10} className={sortField === field && sortDir === 'asc' ? 'text-primary' : 'text-slate-300 dark:text-slate-600'} />
      <ChevronDown size={10} className={sortField === field && sortDir === 'desc' ? 'text-primary' : 'text-slate-300 dark:text-slate-600'} />
    </span>
  );

  const clearFilters = () => {
    setStatusFilter('All Status');
    setPriorityFilter('All Priority');
    setSourceFilter('All Sources');
    setAgentFilter('All Users');
    setSearch('');
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className="text-lg">👥</span> Leads
        </h2>
        <div className="flex items-center gap-2">
          <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
            <Plus size={15} /> Add Lead
          </button>
          <button onClick={clearFilters} className="flex items-center gap-2 px-4 py-2 bg-slate-800 dark:bg-slate-600 text-white text-sm font-medium rounded-lg hover:bg-slate-700 dark:hover:bg-slate-500 transition-colors">
            <XCircle size={15} /> Clear All
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-4 mb-4">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3 flex items-center gap-1.5">
          <span className="text-xs">🔽</span> Filters
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ DATE FROM</label>
            <input type="date" className={inputClass} />
          </div>
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ DATE TO</label>
            <input type="date" className={inputClass} />
          </div>
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ STATUS</label>
            <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
              {allStatuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ PRIORITY</label>
            <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
              {allPriorities.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-red-500 font-medium mb-1 block">✱ SOURCE</label>
              <select value={sourceFilter} onChange={(e) => { setSourceFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
                {allSources.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-red-500 font-medium mb-1 block">✱ ASSIGNED TO</label>
              <select value={agentFilter} onChange={(e) => { setAgentFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
                {allAgents.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table Controls */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-dark-border gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-md hover:bg-green-700 transition-colors flex items-center gap-1">
              <FileSpreadsheet size={13} /> CSV
            </button>
            <button className="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-md hover:bg-red-700 transition-colors flex items-center gap-1">
              <FileText size={13} /> PDF
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1">
              <Printer size={13} /> Print
            </button>
            <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">
              Show{' '}
              <select value={entriesPerPage} onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="border border-slate-200 dark:border-slate-600 rounded px-1 py-0.5 text-sm bg-white dark:bg-slate-700 dark:text-white">
                <option>10</option><option>25</option><option>50</option>
              </select>{' '} entries
            </span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 w-full sm:w-auto">
            <Search size={14} className="text-slate-400" />
            <input type="text" placeholder="Search:" value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="bg-transparent text-sm outline-none w-full sm:w-40 dark:text-white" />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header w-8"><input type="checkbox" className="rounded" /></th>
                {[
                  { field: 'id', label: 'ID' }, { field: 'name', label: 'Name' }, { field: 'email', label: 'Email' },
                  { field: 'phone', label: 'Phone' }, { field: 'company', label: 'Company' }, { field: 'status', label: 'Status' },
                  { field: 'source', label: 'Source' }, { field: 'priority', label: 'Priority' }, { field: 'assignedTo', label: 'Assigned To' },
                  { field: 'value', label: 'Value' }, { field: 'followUp', label: 'Follow-up' }, { field: 'created', label: 'Created' },
                ].map(({ field, label }) => (
                  <th key={field} className="table-header cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 select-none" onClick={() => handleSort(field)}>
                    <span className="inline-flex items-center">{label}<SortIcon field={field} /></span>
                  </th>
                ))}
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {paginated.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="table-cell"><input type="checkbox" className="rounded" /></td>
                  <td className="table-cell font-mono text-xs text-slate-500 dark:text-slate-400">{lead.id}</td>
                  <td className="table-cell font-medium text-slate-800 dark:text-white">{lead.name}</td>
                  <td className="table-cell text-slate-500 dark:text-slate-400">{lead.email}</td>
                  <td className="table-cell">{lead.phone}</td>
                  <td className="table-cell">{lead.company}</td>
                  <td className="table-cell"><span className={`badge ${statusBadge[lead.status] || ''}`}>{lead.status}</span></td>
                  <td className="table-cell">{lead.source}</td>
                  <td className="table-cell"><span className={`badge ${priorityBadge[lead.priority] || ''}`}>{lead.priority}</span></td>
                  <td className="table-cell">{lead.assignedTo}</td>
                  <td className="table-cell font-medium text-slate-800 dark:text-white">{lead.value}</td>
                  <td className="table-cell text-slate-500 dark:text-slate-400">{lead.followUp}</td>
                  <td className="table-cell text-slate-500 dark:text-slate-400">{lead.created}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1">
                      {[
                        { icon: Eye, color: 'text-blue-500 hover:text-blue-700' },
                        { icon: Edit2, color: 'text-green-500 hover:text-green-700' },
                        { icon: Trash2, color: 'text-red-500 hover:text-red-700' },
                        { icon: Mail, color: 'text-purple-500 hover:text-purple-700' },
                        { icon: Phone, color: 'text-cyan-500 hover:text-cyan-700' },
                      ].map(({ icon: Icon, color }, i) => (
                        <button key={i} className={`p-1 rounded ${color} transition-colors`}><Icon size={14} /></button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-slate-200 dark:border-dark-border gap-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(currentPage - 1) * entriesPerPage + 1} to {Math.min(currentPage * entriesPerPage, filtered.length)} of {filtered.length} entries
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}
              className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 text-sm rounded-md transition-colors ${currentPage === i + 1 ? 'bg-primary text-white font-medium' : 'border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add Lead Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Lead" width="max-w-2xl">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); Swal.fire({ title: 'Lead Added!', text: 'New lead has been created successfully.', icon: 'success', timer: 2000, showConfirmButton: false, background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff', color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#1e293b' }); }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name</label>
              <input type="text" placeholder="Enter name..." className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
              <input type="email" placeholder="Enter email..." className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone</label>
              <input type="text" placeholder="Enter phone..." className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Company</label>
              <input type="text" placeholder="Enter company..." className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
              <select className={inputClass}>{allStatuses.slice(1).map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Priority</label>
              <select className={inputClass}>{allPriorities.slice(1).map((p) => <option key={p}>{p}</option>)}</select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Source</label>
              <select className={inputClass}>{allSources.slice(1).map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Value (PKR)</label>
              <input type="text" placeholder="Enter value..." className={inputClass} />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors shadow-sm">Add Lead</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
