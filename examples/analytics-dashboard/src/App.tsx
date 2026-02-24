import { useState } from "react";
import {
  BarChart3,
  Globe,
  MousePointerClick,
  Eye,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────
// IMPORTANT: Import strategy
//
// When built as a standalone federated remote, these imports resolve
// from "host_shell/ui" via Module Federation at runtime.
//
// Within this monorepo, the host shell imports this component directly,
// so we import from the host's source tree using the @ alias.
//
// To switch to federated imports for standalone builds, replace:
//   import { Card, ... } from "@/components/ui/card";
// with:
//   import { Card, ... } from "host_shell/ui";
//
// See env.d.ts for the ambient type declarations that enable this.
// ─────────────────────────────────────────────────────────────────────

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ── Mock analytics data ──────────────────────────────────────────────

const kpis = [
  { label: "Page Views", value: "284,102", change: +14.2, icon: Eye },
  { label: "Unique Visitors", value: "63,841", change: +7.8, icon: Globe },
  { label: "Click-through Rate", value: "4.63%", change: -0.3, icon: MousePointerClick },
  { label: "Avg. Session", value: "3m 42s", change: +11.1, icon: Clock },
];

const topPages = [
  { path: "/products", views: 42_810, bounce: "32%" },
  { path: "/pricing", views: 31_204, bounce: "28%" },
  { path: "/blog/react-mf", views: 24_917, bounce: "41%" },
  { path: "/docs/getting-started", views: 19_503, bounce: "22%" },
  { path: "/about", views: 11_287, bounce: "55%" },
];

const trafficSources = [
  { source: "Organic Search", sessions: 28_410, pct: 44.5 },
  { source: "Direct", sessions: 17_046, pct: 26.7 },
  { source: "Referral", sessions: 10_224, pct: 16.0 },
  { source: "Social", sessions: 5_122, pct: 8.0 },
  { source: "Email", sessions: 3_039, pct: 4.8 },
];

// ── Component ────────────────────────────────────────────────────────

export function AnalyticsDashboard() {
  const [range, setRange] = useState("7d");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">
            Traffic and engagement overview
          </p>
        </div>
        <Select value={range} onValueChange={setRange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="24h">Last 24 hours</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const up = kpi.change >= 0;
          return (
            <Card key={kpi.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {kpi.label}
                </CardTitle>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center gap-1 text-xs">
                  {up ? (
                    <ArrowUpRight className="h-3 w-3 text-primary" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-destructive" />
                  )}
                  <span className={up ? "text-primary" : "text-destructive"}>
                    {up ? "+" : ""}
                    {kpi.change}%
                  </span>
                  <span className="text-muted-foreground">vs prev. period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabbed detail section */}
      <Tabs defaultValue="pages">
        <TabsList>
          <TabsTrigger value="pages">Top Pages</TabsTrigger>
          <TabsTrigger value="sources">Traffic Sources</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Pages</CardTitle>
              <CardDescription>Most visited pages in the selected period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPages.map((page, i) => (
                  <div key={page.path}>
                    <div className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-muted-foreground w-4">
                          {i + 1}
                        </span>
                        <code className="text-sm">{page.path}</code>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium tabular-nums">
                          {page.views.toLocaleString()} views
                        </span>
                        <Badge variant="outline" className="text-xs tabular-nums">
                          {page.bounce} bounce
                        </Badge>
                      </div>
                    </div>
                    {i < topPages.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sources" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
              <CardDescription>Where your visitors come from</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trafficSources.map((src) => (
                  <div key={src.source} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span>{src.source}</span>
                      <span className="font-medium tabular-nums">
                        {src.sessions.toLocaleString()} sessions ({src.pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary transition-all"
                        style={{ width: `${src.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Footer note */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <BarChart3 className="h-3 w-3" />
        <span>
          This is a sample remote app loaded via Module Federation. Data is
          mocked.
        </span>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
