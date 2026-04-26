import { Cpu, Wifi, WifiOff, Battery } from "lucide-react";
import type { Device } from "@/lib/api";

const timeAgo = (iso: string) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  return hrs < 24 ? `${hrs}h ago` : `${Math.round(hrs / 24)}d ago`;
};

interface Props { devices: Device[]; loading?: boolean }

export const DevicePanel = ({ devices, loading }: Props) => {
  return (
    <div className="card-surface p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-primary" />
          <h2 className="text-base font-semibold tracking-tight">Devices</h2>
        </div>
        <span className="text-xs text-muted-foreground">
          {devices.filter((d) => d.status === "online").length}/{devices.length} online
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted/50 rounded-lg animate-pulse-soft" />
          ))}
        </div>
      ) : (
        <ul className="space-y-2.5">
          {devices.map((d) => (
            <li
              key={d.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors"
            >
              <div className="relative shrink-0">
                <div
                  className={`h-9 w-9 rounded-lg flex items-center justify-center ${
                    d.status === "online" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {d.status === "online" ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                </div>
                {d.status === "online" && (
                  <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-card animate-pulse-soft" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium truncate">{d.name}</p>
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-1 shrink-0">
                    <Battery className="h-3 w-3" /> {d.battery}%
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className="text-xs text-muted-foreground truncate">{d.location}</p>
                  <p className="text-xs text-muted-foreground shrink-0">{timeAgo(d.lastUpdated)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
