const avatars = [
  "https://images.unsplash.com/photo-1589220286904-3dcef62c68ee?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1634133472760-e5c2bd346787?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1575299833801-85ce40813bac?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1657771072153-878f8b0ce74a?w=80&h=80&fit=crop&crop=face",
];

export const mockMembers = [
  { id: "m1", name: "Alice Chen", email: "alice.chen@airhr.ai", role: "Owner", status: "active", lastActive: "2 min ago", avatar: avatars[0], joinedDate: "2024-01-15" },
  { id: "m2", name: "Marcus Williams", email: "marcus.w@airhr.ai", role: "Admin", status: "active", lastActive: "15 min ago", avatar: avatars[1], joinedDate: "2024-02-20" },
  { id: "m3", name: "Priya Sharma", email: "priya.s@airhr.ai", role: "Member", status: "active", lastActive: "1 hr ago", avatar: avatars[2], joinedDate: "2024-03-10" },
  { id: "m4", name: "James O'Brien", email: "james.ob@airhr.ai", role: "Member", status: "inactive", lastActive: "3 days ago", avatar: avatars[3], joinedDate: "2024-04-05" },
  { id: "m5", name: "Sofia Rodriguez", email: "sofia.r@airhr.ai", role: "Admin", status: "active", lastActive: "30 min ago", avatar: null, joinedDate: "2024-05-12" },
  { id: "m6", name: "David Kim", email: "david.k@airhr.ai", role: "Member", status: "active", lastActive: "45 min ago", avatar: null, joinedDate: "2024-06-18" },
  { id: "m7", name: "Emma Fischer", email: "emma.f@airhr.ai", role: "Viewer", status: "active", lastActive: "2 hr ago", avatar: null, joinedDate: "2024-07-22" },
  { id: "m8", name: "Ravi Patel", email: "ravi.p@airhr.ai", role: "Member", status: "pending", lastActive: "Never", avatar: null, joinedDate: "2024-08-01" },
];

export const mockTeams = [
  { id: "t1", name: "Engineering", description: "Core platform development team", memberCount: 24, lead: "Alice Chen", color: "#3B82F6" },
  { id: "t2", name: "Product Design", description: "UI/UX and design systems", memberCount: 8, lead: "Marcus Williams", color: "#8B5CF6" },
  { id: "t3", name: "Data Science", description: "ML models and analytics", memberCount: 12, lead: "Priya Sharma", color: "#10B981" },
  { id: "t4", name: "People Ops", description: "HR operations and culture", memberCount: 6, lead: "Sofia Rodriguez", color: "#F59E0B" },
  { id: "t5", name: "Security", description: "Infosec and compliance", memberCount: 5, lead: "James O'Brien", color: "#EF4444" },
  { id: "t6", name: "Sales", description: "Revenue and partnerships", memberCount: 15, lead: "David Kim", color: "#06B6D4" },
];

export const mockApiKeys = [
  { id: "ak1", name: "Production API", key: "sk-airhr-prod...8d9s", created: "2024-06-15", lastUsed: "2 min ago", status: "active", calls: 145280, rateLimit: "10,000/min" },
  { id: "ak2", name: "Staging API", key: "sk-airhr-stag...2f7k", created: "2024-07-01", lastUsed: "1 hr ago", status: "active", calls: 32450, rateLimit: "5,000/min" },
  { id: "ak3", name: "Development", key: "sk-airhr-dev...9m3p", created: "2024-08-10", lastUsed: "15 min ago", status: "active", calls: 8920, rateLimit: "1,000/min" },
  { id: "ak4", name: "Legacy Integration", key: "sk-airhr-leg...4x1w", created: "2024-01-20", lastUsed: "30 days ago", status: "revoked", calls: 0, rateLimit: "N/A" },
  { id: "ak5", name: "Webhook Handler", key: "sk-airhr-whk...6t2q", created: "2024-09-05", lastUsed: "5 min ago", status: "active", calls: 67800, rateLimit: "2,000/min" },
];

export const mockApiUsage = [
  { date: "Mon", requests: 12400, errors: 45, latency: 120 },
  { date: "Tue", requests: 15200, errors: 32, latency: 115 },
  { date: "Wed", requests: 18900, errors: 67, latency: 135 },
  { date: "Thu", requests: 14300, errors: 28, latency: 108 },
  { date: "Fri", requests: 21500, errors: 54, latency: 142 },
  { date: "Sat", requests: 8700, errors: 12, latency: 95 },
  { date: "Sun", requests: 6200, errors: 8, latency: 88 },
];

export const mockDashboardStats = {
  totalMembers: 87,
  activeMembers: 72,
  totalApiCalls: "2.4M",
  avgResponseTime: "118ms",
  uptime: "99.97%",
  totalTeams: 6,
};

export const mockUsageData = [
  { month: "Jul", apiCalls: 180000, members: 62 },
  { month: "Aug", apiCalls: 220000, members: 68 },
  { month: "Sep", apiCalls: 310000, members: 74 },
  { month: "Oct", apiCalls: 290000, members: 78 },
  { month: "Nov", apiCalls: 350000, members: 82 },
  { month: "Dec", apiCalls: 420000, members: 87 },
];

export const mockRecentActivity = [
  { id: "a1", user: "Alice Chen", action: "Updated API rate limits", target: "Production API", timestamp: "2 min ago", type: "settings" },
  { id: "a2", user: "Marcus Williams", action: "Invited new member", target: "emma.f@airhr.ai", timestamp: "15 min ago", type: "member" },
  { id: "a3", user: "Priya Sharma", action: "Created new team", target: "Data Science", timestamp: "1 hr ago", type: "team" },
  { id: "a4", user: "System", action: "API key rotated", target: "Staging API", timestamp: "3 hr ago", type: "security" },
  { id: "a5", user: "Sofia Rodriguez", action: "Updated billing plan", target: "Enterprise Plan", timestamp: "5 hr ago", type: "billing" },
  { id: "a6", user: "James O'Brien", action: "Revoked API key", target: "Legacy Integration", timestamp: "1 day ago", type: "security" },
  { id: "a7", user: "David Kim", action: "Added member to team", target: "Sales", timestamp: "1 day ago", type: "team" },
  { id: "a8", user: "Alice Chen", action: "Exported activity logs", target: "Q3 Report", timestamp: "2 days ago", type: "settings" },
];

export const mockActivityLog = [
  { id: "al1", user: "Alice Chen", action: "Updated API rate limits", resource: "Production API", ip: "192.168.1.45", timestamp: "2025-02-12 14:32:10", category: "settings" },
  { id: "al2", user: "Marcus Williams", action: "Invited new member", resource: "emma.f@airhr.ai", ip: "10.0.0.12", timestamp: "2025-02-12 14:17:45", category: "member" },
  { id: "al3", user: "Priya Sharma", action: "Created new team", resource: "Data Science", ip: "172.16.0.8", timestamp: "2025-02-12 13:45:22", category: "team" },
  { id: "al4", user: "System", action: "API key auto-rotated", resource: "Staging API", ip: "—", timestamp: "2025-02-12 11:00:00", category: "security" },
  { id: "al5", user: "Sofia Rodriguez", action: "Upgraded billing plan", resource: "Enterprise Plan", ip: "192.168.2.101", timestamp: "2025-02-12 09:15:33", category: "billing" },
  { id: "al6", user: "James O'Brien", action: "Revoked API key", resource: "Legacy Integration", ip: "10.0.1.55", timestamp: "2025-02-11 16:42:18", category: "security" },
  { id: "al7", user: "David Kim", action: "Added member to team", resource: "Sales", ip: "172.16.1.20", timestamp: "2025-02-11 14:28:09", category: "team" },
  { id: "al8", user: "Alice Chen", action: "Exported activity logs", resource: "Q3 Report", ip: "192.168.1.45", timestamp: "2025-02-10 10:05:44", category: "settings" },
  { id: "al9", user: "Emma Fischer", action: "Viewed dashboard", resource: "Overview", ip: "10.0.2.33", timestamp: "2025-02-10 08:30:15", category: "access" },
  { id: "al10", user: "Ravi Patel", action: "Accepted invitation", resource: "Organization", ip: "192.168.3.77", timestamp: "2025-02-09 17:12:50", category: "member" },
];

export const mockBillingPlan = {
  name: "Enterprise",
  price: "$499",
  period: "/month",
  features: [
    "Unlimited API calls",
    "Up to 100 team members",
    "Advanced analytics",
    "SSO & SAML",
    "Priority support",
    "Custom integrations",
    "99.99% SLA",
  ],
  usage: {
    apiCalls: { used: 2400000, limit: "Unlimited" },
    members: { used: 87, limit: 100 },
    storage: { used: 45, limit: 100, unit: "GB" },
  },
};

export const mockInvoices = [
  { id: "inv1", date: "Feb 1, 2025", amount: "$499.00", status: "paid", description: "Enterprise Plan - February 2025" },
  { id: "inv2", date: "Jan 1, 2025", amount: "$499.00", status: "paid", description: "Enterprise Plan - January 2025" },
  { id: "inv3", date: "Dec 1, 2024", amount: "$499.00", status: "paid", description: "Enterprise Plan - December 2024" },
  { id: "inv4", date: "Nov 1, 2024", amount: "$349.00", status: "paid", description: "Pro Plan - November 2024" },
  { id: "inv5", date: "Oct 1, 2024", amount: "$349.00", status: "paid", description: "Pro Plan - October 2024" },
];

export const mockEndpointBreakdown = [
  { name: "/api/candidates", calls: 45200, percentage: 32 },
  { name: "/api/interviews", calls: 28900, percentage: 20 },
  { name: "/api/analytics", calls: 22100, percentage: 15 },
  { name: "/api/screening", calls: 18500, percentage: 13 },
  { name: "/api/reports", calls: 14200, percentage: 10 },
  { name: "Other", calls: 14100, percentage: 10 },
];
