// Dashboard analytics data
export const statsCards = [
  { label: 'Total Leads', value: '2,456', change: '+12.5%', trend: 'up', color: 'blue' },
  { label: 'Active Deals', value: '148', change: '+8.2%', trend: 'up', color: 'emerald' },
  { label: 'Revenue (PKR)', value: '4.8M', change: '+23.1%', trend: 'up', color: 'purple' },
  { label: 'Conversion Rate', value: '32.4%', change: '-2.1%', trend: 'down', color: 'orange' },
];

export const revenueChartData = [
  { month: 'Jul', value: 280000 },
  { month: 'Aug', value: 350000 },
  { month: 'Sep', value: 420000 },
  { month: 'Oct', value: 390000 },
  { month: 'Nov', value: 520000 },
  { month: 'Dec', value: 610000 },
  { month: 'Jan', value: 580000 },
  { month: 'Feb', value: 750000 },
];

export const pipelineData = [
  { stage: 'New', count: 45, color: '#3b82f6' },
  { stage: 'Contacted', count: 32, color: '#f97316' },
  { stage: 'Qualified', count: 28, color: '#22c55e' },
  { stage: 'Proposal', count: 18, color: '#a855f7' },
  { stage: 'Negotiation', count: 12, color: '#eab308' },
  { stage: 'Won', count: 8, color: '#10b981' },
  { stage: 'Lost', count: 5, color: '#ef4444' },
];

export const sourceDistribution = [
  { name: 'Website', value: 35, color: '#3b82f6' },
  { name: 'WhatsApp', value: 25, color: '#22c55e' },
  { name: 'Google Ads', value: 18, color: '#f97316' },
  { name: 'LinkedIn', value: 12, color: '#0ea5e9' },
  { name: 'Referral', value: 10, color: '#a855f7' },
];

export const recentActivities = [
  { id: 1, action: 'New lead added', user: 'Agent 1', target: 'Customer 18', time: '5 min ago', type: 'lead' },
  { id: 2, action: 'Deal moved to Won', user: 'Agent 3', target: 'Company Delta', time: '12 min ago', type: 'deal' },
  { id: 3, action: 'Email sent', user: 'Agent 2', target: 'Customer 12', time: '25 min ago', type: 'email' },
  { id: 4, action: 'Call completed', user: 'Agent 1', target: 'Customer 5', time: '1 hour ago', type: 'call' },
  { id: 5, action: 'Meeting scheduled', user: 'Manager 1', target: 'Company Beta', time: '2 hours ago', type: 'meeting' },
  { id: 6, action: 'Proposal sent', user: 'Agent 2', target: 'Customer 9', time: '3 hours ago', type: 'proposal' },
  { id: 7, action: 'Follow-up reminder', user: 'Agent 3', target: 'Customer 14', time: '4 hours ago', type: 'reminder' },
  { id: 8, action: 'Lead status changed', user: 'Agent 1', target: 'Customer 3', time: '5 hours ago', type: 'status' },
];

export const topDeals = [
  { id: 1, company: 'Company Epsilon', contact: 'Customer 5', value: 'PKR 750,000', stage: 'Negotiation', probability: 80 },
  { id: 2, company: 'Company Delta', contact: 'Customer 4', value: 'PKR 530,000', stage: 'Proposal Sent', probability: 65 },
  { id: 3, company: 'Company Mu', contact: 'Customer 12', value: 'PKR 620,000', stage: 'Proposal Sent', probability: 70 },
  { id: 4, company: 'Company Iota', contact: 'Customer 9', value: 'PKR 600,000', stage: 'Contacted', probability: 45 },
  { id: 5, company: 'Company Nu', contact: 'Customer 13', value: 'PKR 450,000', stage: 'Negotiation', probability: 72 },
  { id: 6, company: 'Company Xi', contact: 'Customer 14', value: 'PKR 800,000', stage: 'Won', probability: 100 },
];
