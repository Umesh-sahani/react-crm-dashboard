import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Modal from './components/Modal'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import KanbanBoard from './pages/KanbanBoard'
import CalendarPage from './pages/Calendar'
import LeadSources from './pages/LeadSources'
import { Plus } from 'lucide-react'
import Swal from 'sweetalert2'

// Enhanced Placeholder with Create modal + SweetAlert2
function PlaceholderPage({ title, fields = [] }) {
  const [modalOpen, setModalOpen] = useState(false);

  const defaultFields = fields.length > 0 ? fields : [
    { label: 'Name', type: 'text', placeholder: `Enter ${title.toLowerCase()} name...` },
    { label: 'Description', type: 'textarea', placeholder: 'Enter description...' },
    { label: 'Status', type: 'select', options: ['Active', 'Inactive', 'Pending'] },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setModalOpen(false);
    Swal.fire({
      title: 'Created!',
      text: `${title} has been created successfully.`,
      icon: 'success',
      timer: 2000,
      showConfirmButton: false,
      background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#1e293b',
    });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">{title}</h2>
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
          <Plus size={15} /> Create New
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-dark-border p-12 flex flex-col items-center justify-center min-h-[40vh]">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
          <span className="text-2xl">📁</span>
        </div>
        <h3 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-1.5">No {title} Yet</h3>
        <p className="text-slate-400 dark:text-slate-500 text-sm mb-5 text-center max-w-sm">
          Get started by creating your first entry.
        </p>
        <button onClick={() => setModalOpen(true)} className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors">
          + Add {title}
        </button>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Create ${title}`}>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {defaultFields.map((field) => (
            <div key={field.label}>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea placeholder={field.placeholder} rows={3}
                  className="w-full border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary bg-white dark:bg-slate-700 dark:text-white transition-colors resize-none" />
              ) : field.type === 'select' ? (
                <select className="w-full border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary bg-white dark:bg-slate-700 dark:text-white transition-colors">
                  {field.options.map((opt) => <option key={opt}>{opt}</option>)}
                </select>
              ) : (
                <input type={field.type} placeholder={field.placeholder}
                  className="w-full border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary bg-white dark:bg-slate-700 dark:text-white transition-colors" />
              )}
            </div>
          ))}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors shadow-sm">Create</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/kanban" element={<KanbanBoard />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/lead-sources" element={<LeadSources />} />
        <Route path="/activities" element={
          <PlaceholderPage title="Activities" fields={[
            { label: 'Activity Type', type: 'select', options: ['Call', 'Email', 'Meeting', 'Note'] },
            { label: 'Subject', type: 'text', placeholder: 'Enter subject...' },
            { label: 'Related To', type: 'text', placeholder: 'Lead or contact name...' },
            { label: 'Date & Time', type: 'datetime-local' },
            { label: 'Notes', type: 'textarea', placeholder: 'Additional notes...' },
          ]} />
        } />
        <Route path="/tasks" element={
          <PlaceholderPage title="Tasks" fields={[
            { label: 'Task Title', type: 'text', placeholder: 'Enter task title...' },
            { label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'] },
            { label: 'Assigned To', type: 'select', options: ['Agent 1', 'Agent 2', 'Agent 3', 'Manager 1'] },
            { label: 'Due Date', type: 'date' },
            { label: 'Description', type: 'textarea', placeholder: 'Task description...' },
          ]} />
        } />
        <Route path="/users" element={
          <PlaceholderPage title="Users" fields={[
            { label: 'Full Name', type: 'text', placeholder: 'Enter full name...' },
            { label: 'Email', type: 'email', placeholder: 'Enter email...' },
            { label: 'Role', type: 'select', options: ['Admin', 'Manager', 'Agent'] },
            { label: 'Phone', type: 'text', placeholder: 'Enter phone number...' },
          ]} />
        } />
        <Route path="/products" element={
          <PlaceholderPage title="Products & Services" fields={[
            { label: 'Product Name', type: 'text', placeholder: 'Enter product name...' },
            { label: 'Category', type: 'select', options: ['Software', 'Hardware', 'Service', 'Subscription'] },
            { label: 'Price', type: 'number', placeholder: 'Enter price (PKR)...' },
            { label: 'Description', type: 'textarea', placeholder: 'Product description...' },
          ]} />
        } />
        <Route path="/customers" element={
          <PlaceholderPage title="Customers" fields={[
            { label: 'Company Name', type: 'text', placeholder: 'Enter company name...' },
            { label: 'Contact Person', type: 'text', placeholder: 'Enter contact person...' },
            { label: 'Email', type: 'email', placeholder: 'Enter email...' },
            { label: 'Industry', type: 'select', options: ['Technology', 'Finance', 'Healthcare', 'Education', 'Retail'] },
          ]} />
        } />
        <Route path="/email-templates" element={
          <PlaceholderPage title="Email Templates" fields={[
            { label: 'Template Name', type: 'text', placeholder: 'Enter template name...' },
            { label: 'Subject Line', type: 'text', placeholder: 'Enter email subject...' },
            { label: 'Category', type: 'select', options: ['Welcome', 'Follow-up', 'Promotion', 'Notification'] },
            { label: 'Body', type: 'textarea', placeholder: 'Enter email body...' },
          ]} />
        } />
        <Route path="/email-triggers" element={
          <PlaceholderPage title="Email Triggers" fields={[
            { label: 'Trigger Name', type: 'text', placeholder: 'Enter trigger name...' },
            { label: 'Event', type: 'select', options: ['Lead Created', 'Lead Updated', 'Deal Won', 'Deal Lost', 'Follow-up Due'] },
            { label: 'Template', type: 'select', options: ['Welcome Email', 'Follow-up Email', 'Thank You Email'] },
            { label: 'Delay (hours)', type: 'number', placeholder: '0' },
          ]} />
        } />
        <Route path="/settings" element={
          <PlaceholderPage title="Settings" fields={[
            { label: 'Company Name', type: 'text', placeholder: 'Your company name...' },
            { label: 'Currency', type: 'select', options: ['PKR', 'USD', 'EUR', 'GBP'] },
            { label: 'Timezone', type: 'select', options: ['Asia/Karachi', 'UTC', 'America/New_York', 'Europe/London'] },
          ]} />
        } />
        <Route path="/system-settings" element={
          <PlaceholderPage title="System Settings" fields={[
            { label: 'SMTP Host', type: 'text', placeholder: 'smtp.example.com' },
            { label: 'SMTP Port', type: 'number', placeholder: '587' },
            { label: 'Sender Email', type: 'email', placeholder: 'noreply@example.com' },
          ]} />
        } />
        <Route path="/ai-assistant" element={<Dashboard />} />
        <Route path="/about" element={
          <PlaceholderPage title="About App" fields={[
            { label: 'Feedback', type: 'textarea', placeholder: 'Share your feedback...' },
          ]} />
        } />
      </Route>
    </Routes>
  );
}
