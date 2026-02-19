// Calendar events for February 2026
// Types: 'activity' (blue), 'task' (green), 'overdue' (red), 'completed' (gray)
export const calendarEvents = [
  // Week 1 (Feb 1 is Sunday)
  { date: 1, title: 'Pricing negotiation', type: 'activity' },
  { date: 2, title: 'Deal confirmation', type: 'activity' },
  { date: 3, title: 'Final discussion', type: 'activity' },
  { date: 4, title: 'Initial inquiry response', type: 'activity' },
  { date: 5, title: 'Campaign follow-up', type: 'activity' },
  { date: 6, title: 'Budget discussion', type: 'activity' },
  { date: 7, title: 'Internal restructuring update', type: 'activity' },

  // Week 2
  { date: 8, title: 'Proposal review follow-up', type: 'task' },
  { date: 9, title: 'CMS demo presentation', type: 'task' },
  { date: 10, title: 'Appointment reminder', type: 'task' },
  { date: 11, title: 'Demo scheduling call', type: 'task' },
  { date: 12, title: 'Project scope review', type: 'task' },
  { date: 13, title: 'Revised quotation sent', type: 'task' },
  { date: 14, title: 'Decision maker call', type: 'task' },

  { date: 10, title: 'Call for portfolio discussion', type: 'overdue' },
  { date: 13, title: 'Send thank you note', type: 'completed' },
  { date: 14, title: 'Review competitor pricing', type: 'completed' },

  // Week 3
  { date: 15, title: 'Mockup delivery', type: 'activity' },
  { date: 16, title: 'demo1', type: 'overdue' },
  { date: 16, title: 'Send project invoice', type: 'completed' },
  { date: 17, title: 'Send mockup reminders', type: 'task' },
  { date: 17, title: 'Send revised quotation', type: 'task' },
  { date: 17, title: 'Send technical specifications', type: 'task' },
  { date: 18, title: 'Follow-up on CRM demo', type: 'task' },
  { date: 19, title: 'Schedule product demo', type: 'task' },
  { date: 20, title: 'Prepare student system proposal', type: 'task' },
  { date: 21, title: 'Prepare budget-friendly proposal', type: 'task' },

  { date: 15, title: 'Send CRM comparison discussion', type: 'completed' },
  { date: 18, title: 'Schedule introductory call', type: 'activity' },
  { date: 19, title: 'Schedule demo call', type: 'activity' },
  { date: 20, title: 'Prepare demo environment', type: 'activity' },
  { date: 21, title: 'Schedule feedback meeting', type: 'activity' },

  // Week 4
  { date: 22, title: 'Arrange office visit', type: 'completed' },
  { date: 23, title: 'Send contract draft', type: 'task' },
  { date: 24, title: 'Finalize KYB documents', type: 'task' },
];

export const calendarLegend = [
  { label: 'Activity', count: 16, color: 'bg-blue-500' },
  { label: 'Task', count: 19, color: 'bg-green-500' },
  { label: 'Overdue', count: 2, color: 'bg-red-500' },
  { label: 'Completed', count: 6, color: 'bg-gray-400' },
];
