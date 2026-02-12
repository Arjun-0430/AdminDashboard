import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Shield, Bell, Palette, Save } from "lucide-react";
import { toast } from "sonner";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function Settings() {
  const [orgName, setOrgName] = useState("AIRHR AI");
  const [orgUrl, setOrgUrl] = useState("airhr.ai");
  const [twoFactor, setTwoFactor] = useState(true);
  const [sso, setSso] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [slackNotifs, setSlackNotifs] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <Layout title="Settings">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6 max-w-4xl"
      >
        {/* Header */}
        <motion.div variants={item}>
          <p className="uppercase tracking-widest text-xs font-semibold text-muted-foreground mb-1">Configuration</p>
          <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Settings
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Manage your organization preferences</p>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={item}>
          <Tabs defaultValue="general" data-testid="settings-tabs">
            <TabsList className="grid w-full grid-cols-4 max-w-lg">
              <TabsTrigger value="general" data-testid="tab-general" className="gap-2 text-xs sm:text-sm">
                <Building2 className="w-3.5 h-3.5 hidden sm:block" />
                General
              </TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security" className="gap-2 text-xs sm:text-sm">
                <Shield className="w-3.5 h-3.5 hidden sm:block" />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications" data-testid="tab-notifications" className="gap-2 text-xs sm:text-sm">
                <Bell className="w-3.5 h-3.5 hidden sm:block" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="branding" data-testid="tab-branding" className="gap-2 text-xs sm:text-sm">
                <Palette className="w-3.5 h-3.5 hidden sm:block" />
                Branding
              </TabsTrigger>
            </TabsList>

            {/* General */}
            <TabsContent value="general" className="mt-6">
              <Card data-testid="general-settings">
                <CardHeader>
                  <CardTitle className="text-base">Organization Details</CardTitle>
                  <CardDescription>Basic information about your organization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="org-name">Organization Name</Label>
                      <Input
                        id="org-name"
                        data-testid="org-name-input"
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="org-url">Domain</Label>
                      <Input
                        id="org-url"
                        data-testid="org-url-input"
                        value={orgUrl}
                        onChange={(e) => setOrgUrl(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="org-id">Organization ID</Label>
                    <Input id="org-id" value="org_airhr_2024xk9m" disabled className="font-mono text-sm bg-muted" />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Default Timezone</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Used for activity logs and reports</p>
                    </div>
                    <Select defaultValue="utc">
                      <SelectTrigger data-testid="timezone-select" className="w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                        <SelectItem value="est">Eastern Time (EST)</SelectItem>
                        <SelectItem value="cet">Central European (CET)</SelectItem>
                        <SelectItem value="ist">India (IST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button data-testid="save-general-btn" onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security */}
            <TabsContent value="security" className="mt-6">
              <Card data-testid="security-settings">
                <CardHeader>
                  <CardTitle className="text-base">Security Settings</CardTitle>
                  <CardDescription>Configure authentication and access controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Two-Factor Authentication</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Require 2FA for all organization members</p>
                    </div>
                    <Switch
                      data-testid="2fa-switch"
                      checked={twoFactor}
                      onCheckedChange={setTwoFactor}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Single Sign-On (SSO)</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Enable SAML-based SSO for your organization</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0">
                        Configured
                      </Badge>
                      <Switch
                        data-testid="sso-switch"
                        checked={sso}
                        onCheckedChange={setSso}
                      />
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">IP Whitelisting</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Restrict access to specific IP addresses</p>
                    </div>
                    <Switch
                      data-testid="ip-whitelist-switch"
                      checked={ipWhitelist}
                      onCheckedChange={setIpWhitelist}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Session Timeout</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Automatically log out inactive users</p>
                    </div>
                    <Select value={sessionTimeout} onValueChange={setSessionTimeout}>
                      <SelectTrigger data-testid="session-timeout-select" className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button data-testid="save-security-btn" onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications */}
            <TabsContent value="notifications" className="mt-6">
              <Card data-testid="notification-settings">
                <CardHeader>
                  <CardTitle className="text-base">Notification Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Email Notifications</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Receive important updates via email</p>
                    </div>
                    <Switch
                      data-testid="email-notif-switch"
                      checked={emailNotifs}
                      onCheckedChange={setEmailNotifs}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Slack Integration</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Post notifications to your Slack channel</p>
                    </div>
                    <Switch
                      data-testid="slack-notif-switch"
                      checked={slackNotifs}
                      onCheckedChange={setSlackNotifs}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Weekly Digest</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Receive a weekly summary of organization activity</p>
                    </div>
                    <Switch
                      data-testid="weekly-digest-switch"
                      checked={weeklyDigest}
                      onCheckedChange={setWeeklyDigest}
                    />
                  </div>
                  <Button data-testid="save-notif-btn" onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Branding */}
            <TabsContent value="branding" className="mt-6">
              <Card data-testid="branding-settings">
                <CardHeader>
                  <CardTitle className="text-base">Brand Customization</CardTitle>
                  <CardDescription>Customize the look and feel of your dashboard</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Brand Logo</Label>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center border-2 border-dashed border-border">
                        <span className="text-primary font-bold text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>AI</span>
                      </div>
                      <Button variant="outline" data-testid="upload-logo-btn">Upload Logo</Button>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <div className="flex items-center gap-3">
                      {["#2563EB", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#06B6D4"].map((color) => (
                        <button
                          key={color}
                          data-testid={`color-${color}`}
                          className="w-8 h-8 rounded-full border-2 border-transparent hover:border-foreground/20 transition-colors"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label>Custom Domain</Label>
                    <Input
                      data-testid="custom-domain-input"
                      placeholder="admin.yourdomain.com"
                      className="max-w-md"
                    />
                    <p className="text-xs text-muted-foreground">Requires DNS CNAME configuration</p>
                  </div>
                  <Button data-testid="save-branding-btn" onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
