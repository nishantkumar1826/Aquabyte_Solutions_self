import { useEffect, useState } from "react";
import { Activity, Droplets, Gauge, Waves } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { StatCard } from "@/components/StatCard";
import { Graph } from "@/components/Graph";
import { AlertsPanel } from "@/components/AlertsPanel";
import { DevicePanel } from "@/components/DevicePanel";
import { useWaterData } from "@/hooks/useWaterData";
import { useDevices } from "@/hooks/useDevices";
import { fetchAlerts, type Alert } from "@/lib/api";

const Index = () => {
  const { data, loading, error } = useWaterData(4000);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const { devices, loading: devicesLoading } = useDevices();
  const [alertsLoading, setAlertsLoading] = useState(true);

  useEffect(() => {
    document.title = "AquaByte — IoT Water Intelligence";
    let active = true;
    const load = async () => {
      try {
        const a = await fetchAlerts();
        if (active) setAlerts(a);
      } finally {
        if (active) setAlertsLoading(false);
      }
    };
    load();
    const id = setInterval(load, 8000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const auxLoading = alertsLoading || devicesLoading;

  return (
    <div className="min-h-screen bg-[var(--gradient-surface)]">
      <Navbar />
      <main className="container py-8 space-y-6">
        <header className="flex items-end justify-between flex-wrap gap-4 animate-fade-in">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Water Intelligence <span className="text-gradient">Dashboard</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time telemetry across all connected devices
              {data && (
                <> · updated {new Date(data.updatedAt).toLocaleTimeString()}</>
              )}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 text-success text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse-soft" />
            Live · {devices.filter((d) => d.status === "online").length} sensors streaming
          </div>
        </header>

        {error && (
          <div className="card-surface p-4 border-destructive/30 bg-destructive/5 text-destructive text-sm">
            {error}
          </div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Current Flow Rate"
            value={data ? data.flowRate.toFixed(1) : "—"}
            unit="L/min"
            icon={Gauge}
            accent="primary"
            delta="3.2% vs avg"
            trend="up"
            loading={loading}
          />
          <StatCard
            label="Today's Usage"
            value={data ? data.todayUsage.toLocaleString() : "—"}
            unit="L"
            icon={Droplets}
            accent="accent"
            delta="vs 3,210 yesterday"
            trend="up"
            loading={loading}
          />
          <StatCard
            label="Total Usage"
            value={data ? `${(data.totalUsage / 1000).toFixed(1)}k` : "—"}
            unit="L"
            icon={Waves}
            accent="success"
            delta="all-time"
            loading={loading}
          />
          <StatCard
            label="Active Alerts"
            value={String(alerts.filter((a) => a.severity !== "info").length)}
            unit="open"
            icon={Activity}
            accent="warning"
            delta={`${alerts.filter((a) => a.severity === "critical").length} critical`}
            trend="down"
            loading={auxLoading}
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Graph
              hourly={data?.hourly ?? []}
              daily={data?.daily ?? []}
              loading={loading}
            />
          </div>
          <AlertsPanel alerts={alerts} loading={auxLoading} />
        </section>

        <section>
          <DevicePanel devices={devices} loading={auxLoading} />
        </section>

        <footer className="pt-4 pb-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AquaByte Engineering Solutions · Built for operators
        </footer>
      </main>
    </div>
  );
};

export default Index;
