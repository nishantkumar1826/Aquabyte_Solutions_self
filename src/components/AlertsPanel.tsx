import { AlertTriangle, Droplet, TrendingUp, Bell } from "lucide-react";
import type { Alert } from "@/lib/api";

const iconFor = (t: Alert["type"]) =>
  t === "leak" ? Droplet : t === "spike" ? TrendingUp : AlertTriangle;

const styleFor = (s: Alert["severity"]) =>
  s === "critical"
    ? "bg-destructive/10 text-destructive border-destructive/20"
    : s === "warning"
    ? "bg-warning/10 text-warning border-warning/20"
    : "bg-accent-soft text-accent border-accent/20";

const timeAgo = (iso: string) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
};

interface Props { alerts: Alert[]; loading?: boolean }

export const AlertsPanel = ({ alerts, loading }: Props) => {
  return (
    <div className="card-surface p-6 animate-fade-in h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          <h2 className="text-base font-semibold tracking-tight">Active Alerts</h2>
        </div>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
          {alerts.length}
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted/50 rounded-lg animate-pulse-soft" />
          ))}
        </div>
      ) : alerts.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">All systems nominal</p>
      ) : (
        <ul className="space-y-3">
          {alerts.map((a) => {
            const Icon = iconFor(a.type);
            return (
              <li
                key={a.id}
                className="group flex gap-3 p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-secondary/40 transition-all cursor-pointer"
              >
                <div className={`h-9 w-9 rounded-lg border flex items-center justify-center shrink-0 ${styleFor(a.severity)}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">{a.message}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{a.device}</span>
                    <span>·</span>
                    <span>{timeAgo(a.timestamp)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
