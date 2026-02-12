import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Users,
  Zap,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Shield,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { mockDashboardStats, mockUsageData, mockRecentActivity, mockEndpointBreakdown } from "@/lib/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const kpis = [
  { label: "Total Members", value: mockDashboardStats.totalMembers, change: "+12%", up: true, icon: Users, color: "text-blue-500" },
  { label: "API Calls (30d)", value: mockDashboardStats.totalApiCalls, change: "+24%", up: true, icon: Zap, color: "text-emerald-500" },
  { label: "Avg Response", value: mockDashboardStats.avgResponseTime, change: "-8ms", up: false, icon: Clock, color: "text-amber-500" },
  { label: "Uptime", value: mockDashboardStats.uptime, change: "+0.02%", up: true, icon: Shield, color: "text-violet-500" },
];

const activityTypeColors = {
  settings: "bg-blue-500/10 text-blue-500",
  member: "bg-emerald-500/10 text-emerald-500",
  team: "bg-violet-500/10 text-violet-500",
  security: "bg-red-500/10 text-red-500",
  billing: "bg-amber-500/10 text-amber-500",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border rounded-lg p-3 shadow-lg text-sm">
      <p className="font-medium text-foreground mb-1">{label}</p>
      {payload.map((entry, idx) => (
        <p key={idx} className="text-muted-foreground">
          {entry.name}: <span className="font-mono font-medium text-foreground">{typeof entry.value === "number" ? entry.value.toLocaleString() : entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function DashboardOverview() {
  return (
    <Layout title="Overview">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8 max-w-7xl mx-auto"
      >
        {/* Overline */}
        <motion.div variants={item}>
          <p className="uppercase tracking-widest text-xs font-semibold text-muted-foreground mb-2">Dashboard</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Welcome back, Alice
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">Here's what's happening with your organization today.</p>
        </motion.div>

        {/* KPI Cards */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {kpis.map((kpi) => (
            <Card key={kpi.label} data-testid={`kpi-${kpi.label.toLowerCase().replace(/[\s()]/g, "-")}`} className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-muted ${kpi.color}`}>
                    <kpi.icon className="w-4 h-4" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${kpi.up ? "text-emerald-500" : "text-blue-500"}`}>
                    {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-2xl font-bold tracking-tight font-mono">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Charts row */}
        <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-7 gap-4 md:gap-6">
          {/* API Usage Chart */}
          <Card className="lg:col-span-4" data-testid="usage-chart">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">API Usage Trend</CardTitle>
              <CardDescription>Monthly API calls over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockUsageData}>
                    <defs>
                      <linearGradient id="colorApi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `${v / 1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="apiCalls" name="API Calls" stroke="hsl(217, 91%, 60%)" fill="url(#colorApi)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Endpoint Breakdown */}
          <Card className="lg:col-span-3" data-testid="endpoint-breakdown">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Top Endpoints</CardTitle>
              <CardDescription>Request distribution by endpoint</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockEndpointBreakdown} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="calls" name="Calls" fill="hsl(217, 91%, 60%)" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item}>
          <Card data-testid="recent-activity">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                  <CardDescription>Latest actions across your organization</CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs">Live</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.slice(0, 6).map((act) => (
                  <div key={act.id} className="flex items-start gap-3 group" data-testid={`activity-item-${act.id}`}>
                    <div className={`mt-0.5 p-1.5 rounded-md ${activityTypeColors[act.type] || "bg-muted text-muted-foreground"}`}>
                      <TrendingUp className="w-3 h-3" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{act.user}</span>{" "}
                        <span className="text-muted-foreground">{act.action}</span>{" "}
                        <span className="font-medium">{act.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{act.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
