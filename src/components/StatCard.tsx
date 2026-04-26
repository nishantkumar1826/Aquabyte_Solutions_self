import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
  icon: LucideIcon;
  accent?: "primary" | "accent" | "success" | "warning";
  loading?: boolean;
}

const accentMap = {
  primary: "from-primary/10 to-primary/0 text-primary",
  accent: "from-accent/10 to-accent/0 text-accent",
  success: "from-success/10 to-success/0 text-success",
  warning: "from-warning/10 to-warning/0 text-warning",
};

export const StatCard = ({
  label,
  value,
  unit,
  delta,
  trend = "flat",
  icon: Icon,
  accent = "primary",
  loading,
}: StatCardProps) => {
  return (
    <div className="card-surface p-5 animate-fade-in relative overflow-hidden">
      <div
        className={`absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br ${accentMap[accent]} blur-2xl opacity-60 pointer-events-none`}
      />
      <div className="flex items-start justify-between relative">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          {loading ? (
            <div className="mt-3 h-8 w-28 bg-muted rounded animate-pulse-soft" />
          ) : (
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold tracking-tight tabular-nums">{value}</span>
              {unit && <span className="text-sm text-muted-foreground font-medium">{unit}</span>}
            </div>
          )}
          {delta && !loading && (
            <p
              className={`mt-2 text-xs font-medium inline-flex items-center gap-1 ${
                trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground"
              }`}
            >
              {trend === "up" ? "▲" : trend === "down" ? "▼" : "—"} {delta}
            </p>
          )}
        </div>
        <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${accentMap[accent]} flex items-center justify-center`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
