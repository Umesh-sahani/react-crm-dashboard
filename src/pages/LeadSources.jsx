import { useState, useMemo } from 'react';
import { sourcesData } from '../data/sources';
import Modal from '../components/Modal';
import Swal from 'sweetalert2';
import {
  Search,
  Plus,
  FileSpreadsheet,
  FileText,
  Printer,
  Eye,
  Edit2,
  Trash2,
  XCircle,
} from 'lucide-react';

const allStatuses = ['All Status', 'Active', 'Inactive'];
const allTypes = ['All Types', 'Online', 'Offline', 'Paid', 'Direct'];
const allCategories = ['All Categories', 'Search Engine', 'Social Media', 'Email Campaign', 'Event', 'Referral', 'Other'];

const inputClass = 'w-full border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm outline-none focus:border-primary bg-white dark:bg-slate-700 dark:text-white transition-colors';

export default function LeadSources() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    let data = [...sourcesData];
    if (statusFilter !== 'All Status') data = data.filter((s) => s.status === statusFilter);
    if (typeFilter !== 'All Types') data = data.filter((s) => s.type === typeFilter);
    if (categoryFilter !== 'All Categories') data = data.filter((s) => s.category === categoryFilter);
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.id.toLowerCase().includes(q));
    }
    return data;
  }, [search, statusFilter, typeFilter, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / entriesPerPage);
  const paginated = filtered.slice((currentPage - 1) * entriesPerPage, currentPage * entriesPerPage);

  const clearFilters = () => { setStatusFilter('All Status'); setTypeFilter('All Types'); setCategoryFilter('All Categories'); setSearch(''); setCurrentPage(1); };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className="text-lg">📣</span> Lead Sources
        </h2>
        <div className="flex items-center gap-2">
          <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
            <Plus size={15} /> Add Source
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ STATUS</label>
            <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
              {allStatuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ SOURCE TYPE</label>
            <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
              {allTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-red-500 font-medium mb-1 block">✱ CATEGORY</label>
            <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }} className={inputClass}>
              {allCategories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-dark-border gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-md hover:bg-green-700 transition-colors flex items-center gap-1"><FileSpreadsheet size={13} /> CSV</button>
            <button className="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-md hover:bg-red-700 transition-colors flex items-center gap-1"><FileText size={13} /> PDF</button>
            <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"><Printer size={13} /> Print</button>
            <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">
              Show <select value={entriesPerPage} onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="border border-slate-200 dark:border-slate-600 rounded px-1 py-0.5 text-sm bg-white dark:bg-slate-700 dark:text-white">
                <option>10</option><option>25</option><option>50</option>
              </select> entries
            </span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 w-full sm:w-auto">
            <Search size={14} className="text-slate-400" />
            <input type="text" placeholder="Search:" value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="bg-transparent text-sm outline-none w-full sm:w-40 dark:text-white" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header w-8"><input type="checkbox" className="rounded" /></th>
                <th className="table-header">Source Name</th>
                <th className="table-header">Description</th>
                <th className="table-header">Type</th>
                <th className="table-header">Category</th>
                <th className="table-header">Cost/Lead</th>
                <th className="table-header">Status</th>
                <th className="table-header">Created</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {paginated.map((source) => (
                <tr key={source.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="table-cell"><input type="checkbox" className="rounded" /></td>
                  <td className="table-cell font-medium text-slate-800 dark:text-white">{source.name}</td>
                  <td className="table-cell text-slate-500 dark:text-slate-400">{source.description}</td>
                  <td className="table-cell">{source.type}</td>
                  <td className="table-cell">{source.category}</td>
                  <td className="table-cell font-medium">{source.costPerLead === '-' ? '-' : source.costPerLead}</td>
                  <td className="table-cell">
                    <span className={`badge ${source.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>{source.status}</span>
                  </td>
                  <td className="table-cell text-slate-500 dark:text-slate-400">{source.created}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1">
                      <button className="p-1 rounded text-blue-500 hover:text-blue-700 transition-colors"><Eye size={14} /></button>
                      <button className="p-1 rounded text-green-500 hover:text-green-700 transition-colors"><Edit2 size={14} /></button>
                      <button className="p-1 rounded text-red-500 hover:text-red-700 transition-colors"><Trash2 size={14} /></button>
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
              className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Previous</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 text-sm rounded-md transition-colors ${currentPage === i + 1 ? 'bg-primary text-white font-medium' : 'border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-sm border border-slate-200 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next</button>
          </div>
        </div>
      </div>

      {/* Add Source Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Source">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); Swal.fire({ title: 'Source Added!', text: 'Lead source has been created successfully.', icon: 'success', timer: 2000, showConfirmButton: false, background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff', color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#1e293b' }); }}>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Source Name</label>
            <input type="text" placeholder="Enter source name..." className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description</label>
            <textarea placeholder="Enter description..." rows={3} className={inputClass + ' resize-none'} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Type</label>
              <select className={inputClass}>{allTypes.slice(1).map((t) => <option key={t}>{t}</option>)}</select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Category</label>
              <select className={inputClass}>{allCategories.slice(1).map((c) => <option key={c}>{c}</option>)}</select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Cost Per Lead</label>
            <input type="number" placeholder="Enter cost..." className={inputClass} />
          </div>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors shadow-sm">Add Source</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
