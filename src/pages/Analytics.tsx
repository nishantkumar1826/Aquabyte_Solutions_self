import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Graph } from "@/components/Graph";
import { StatCard } from "@/components/StatCard";
import { useWaterData } from "@/hooks/useWaterData";
import { useDevices } from "@/hooks/useDevices";
import { Droplets, Gauge, TrendingUp, Waves } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Analytics = () => {
  const { data, loading } = useWaterData(6000);
  const { devices } = useDevices();

  useEffect(() => {
    document.title = "Analytics — AquaByte";
  }, []);

  const peakHour = data?.hourly.reduce(
    (a, b) => (b.usage > a.usage ? b : a),
    data.hourly[0] ?? { time: "—", usage: 0 },
  );
  const avgDaily = data
    ? Math.round(data.daily.reduce((s, d) => s + d.usage, 0) / data.daily.length)
    : 0;

  return (
    <div className="min-h-screen bg-[var(--gradient-surface)]">
      <Navbar />
      <main className="container py-8 space-y-6">
        <header className="animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Analytics <span className="text-gradient">Insights</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Consumption patterns, peaks, and fleet performance
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Peak Hour"
            value={peakHour?.time ?? "—"}
            unit=""
            icon={TrendingUp}
            accent="primary"
            delta={peakHour ? `${peakHour.usage} L/min` : ""}
            loading={loading}
          />
          <StatCard
            label="Avg Daily Usage"
            value={avgDaily.toLocaleString()}
            unit="L"
            icon={Droplets}
            accent="accent"
            delta="rolling 7-day"
            loading={loading}
          />
          <StatCard
            label="Current Flow"
            value={data ? data.flowRate.toFixed(1) : "—"}
            unit="L/min"
            icon={Gauge}
            accent="success"
            loading={loading}
          />
          <StatCard
            label="Fleet Online"
            value={`${devices.filter((d) => d.status === "online").length}/${devices.length}`}
            unit="devices"
            icon={Waves}
            accent="warning"
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Graph hourly={data?.hourly ?? []} daily={data?.daily ?? []} loading={loading} />

          <div className="card-surface p-6 animate-fade-in">
            <div className="mb-6">
              <h2 className="text-lg font-semibold tracking-tight">Daily Distribution</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Total liters per day</p>
            </div>
            <div className="h-72">
              {loading ? (
                <div className="h-full bg-muted/40 rounded-lg animate-pulse-soft" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.daily ?? []} margin={{ top: 5, right: 8, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.95} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 6" vertical={false} />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--secondary))", opacity: 0.4 }}
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="usage" fill="url(#barFill)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </section>

        <section className="card-surface p-6">
          <h2 className="text-base font-semibold tracking-tight mb-4">Device Battery Health</h2>
          <ul className="space-y-3">
            {devices.map((d) => (
              <li key={d.id} className="flex items-center gap-3">
                <div className="w-44 truncate text-sm">{d.name}</div>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      d.battery > 50 ? "bg-success" : d.battery > 20 ? "bg-warning" : "bg-destructive"
                    }`}
                    style={{ width: `${d.battery}%` }}
                  />
                </div>
                <div className="w-12 text-right text-xs tabular-nums text-muted-foreground">
                  {d.battery}%
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Analytics;
