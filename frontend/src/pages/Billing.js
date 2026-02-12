import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Check, Download, CreditCard, ArrowUpRight } from "lucide-react";
import { mockBillingPlan, mockInvoices } from "@/lib/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function Billing() {
  return (
    <Layout title="Billing">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6 max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={item}>
          <p className="uppercase tracking-widest text-xs font-semibold text-muted-foreground mb-1">Account</p>
          <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Billing & Usage
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Manage your subscription and view invoices</p>
        </motion.div>

        {/* Current Plan */}
        <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <Card className="lg:col-span-2" data-testid="current-plan-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Current Plan</CardTitle>
                  <CardDescription>Your active subscription details</CardDescription>
                </div>
                <Badge className="text-xs bg-primary/10 text-primary hover:bg-primary/20 border-0">
                  {mockBillingPlan.name}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold tracking-tight font-mono">{mockBillingPlan.price}</span>
                <span className="text-muted-foreground text-sm">{mockBillingPlan.period}</span>
              </div>

              <div className="space-y-4">
                {/* Members usage */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Team Members</span>
                    <span className="font-mono font-medium">{mockBillingPlan.usage.members.used} / {mockBillingPlan.usage.members.limit}</span>
                  </div>
                  <Progress value={(mockBillingPlan.usage.members.used / mockBillingPlan.usage.members.limit) * 100} className="h-2" />
                </div>

                {/* Storage usage */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Storage</span>
                    <span className="font-mono font-medium">{mockBillingPlan.usage.storage.used} / {mockBillingPlan.usage.storage.limit} {mockBillingPlan.usage.storage.unit}</span>
                  </div>
                  <Progress value={(mockBillingPlan.usage.storage.used / mockBillingPlan.usage.storage.limit) * 100} className="h-2" />
                </div>

                {/* API Calls */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">API Calls (30d)</span>
                    <span className="font-mono font-medium">2.4M / {mockBillingPlan.usage.apiCalls.limit}</span>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex gap-3">
                <Button data-testid="upgrade-plan-btn" className="gap-2">
                  <ArrowUpRight className="w-4 h-4" />
                  Upgrade Plan
                </Button>
                <Button variant="outline" data-testid="manage-billing-btn">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card data-testid="plan-features-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Plan Features</CardTitle>
              <CardDescription>What's included</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {mockBillingPlan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Invoices */}
        <motion.div variants={item}>
          <Card data-testid="invoices-table">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Invoice History</CardTitle>
                  <CardDescription>Download past invoices</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockInvoices.map((invoice) => (
                    <TableRow key={invoice.id} data-testid={`invoice-row-${invoice.id}`}>
                      <TableCell className="text-sm">{invoice.date}</TableCell>
                      <TableCell className="text-sm">{invoice.description}</TableCell>
                      <TableCell className="font-mono text-sm font-medium">{invoice.amount}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-0"
                        >
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`download-invoice-${invoice.id}`}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </TableCell>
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
