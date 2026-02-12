import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Download, Filter } from "lucide-react";
import { mockActivityLog } from "@/lib/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

const categoryColors = {
  settings: "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 border-0",
  member: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-0",
  team: "bg-violet-500/10 text-violet-600 dark:text-violet-400 hover:bg-violet-500/20 border-0",
  security: "bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 border-0",
  billing: "bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 border-0",
  access: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20 border-0",
};

export default function ActivityLog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = mockActivityLog.filter((log) => {
    const matchSearch =
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.resource.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || log.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <Layout title="Activity Log">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6 max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="uppercase tracking-widest text-xs font-semibold text-muted-foreground mb-1">Audit</p>
            <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Activity Log
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Track all actions across your organization</p>
          </div>
          <Button variant="outline" data-testid="export-logs-btn" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              data-testid="activity-search"
              placeholder="Search activity..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger data-testid="category-filter" className="w-[180px]">
              <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="settings">Settings</SelectItem>
              <SelectItem value="member">Members</SelectItem>
              <SelectItem value="team">Teams</SelectItem>
              <SelectItem value="security">Security</SelectItem>
              <SelectItem value="billing">Billing</SelectItem>
              <SelectItem value="access">Access</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Activity Table */}
        <motion.div variants={item}>
          <Card data-testid="activity-log-table">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead className="hidden md:table-cell">Resource</TableHead>
                    <TableHead className="hidden lg:table-cell">IP Address</TableHead>
                    <TableHead className="hidden md:table-cell">Category</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((log) => (
                    <TableRow key={log.id} data-testid={`activity-row-${log.id}`}>
                      <TableCell className="font-medium text-sm">{log.user}</TableCell>
                      <TableCell className="text-sm">{log.action}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{log.resource}</TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <code className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded">{log.ip}</code>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Badge variant="secondary" className={`text-xs ${categoryColors[log.category] || ""}`}>
                          {log.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{log.timestamp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
