import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useDevices } from "@/hooks/useDevices";
import { Battery, MapPin, Search, Wifi, WifiOff, Cpu, Activity } from "lucide-react";

const Devices = () => {
  const { devices, loading } = useDevices();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "online" | "offline">("all");

  useEffect(() => {
    document.title = "Devices — AquaByte";
  }, []);

  const filtered = useMemo(
    () =>
      devices.filter((d) => {
        const matchesQ =
          d.name.toLowerCase().includes(q.toLowerCase()) ||
          d.location.toLowerCase().includes(q.toLowerCase());
        const matchesFilter = filter === "all" ? true : d.status === filter;
        return matchesQ && matchesFilter;
      }),
    [devices, q, filter],
  );

  const online = devices.filter((d) => d.status === "online").length;

  return (
    <div className="min-h-screen bg-[var(--gradient-surface)]">
      <Navbar />
      <main className="container py-8 space-y-6">
        <header className="flex items-end justify-between flex-wrap gap-4 animate-fade-in">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Device Fleet</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {online}/{devices.length} sensors online · live status
            </p>
          </div>
          <div className="inline-flex p-1 bg-secondary rounded-lg">
            {(["all", "online", "offline"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setFilter(v)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all capitalize ${
                  filter === v
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </header>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              <h2 className="text-base font-semibold tracking-tight">All Devices</h2>
            </div>
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search devices…"
                className="pl-9 pr-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all w-56"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted/50 rounded-lg animate-pulse-soft" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-muted-foreground">
              No devices match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((d) => (
                <article
                  key={d.id}
                  className="rounded-xl border border-border p-5 hover:border-primary/30 hover:shadow-[var(--shadow-md)] transition-all bg-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                        d.status === "online"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {d.status === "online" ? (
                        <Wifi className="h-5 w-5" />
                      ) : (
                        <WifiOff className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                        d.status === "online"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          d.status === "online" ? "bg-success" : "bg-muted-foreground"
                        }`}
                      />
                      {d.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight">{d.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">{d.id}</p>

                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {d.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Battery className="h-3.5 w-3.5" />
                      <div className="flex-1">
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              d.battery > 50
                                ? "bg-success"
                                : d.battery > 20
                                  ? "bg-warning"
                                  : "bg-destructive"
                            }`}
                            style={{ width: `${d.battery}%` }}
                          />
                        </div>
                      </div>
                      <span className="tabular-nums text-xs">{d.battery}%</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Activity className="h-3.5 w-3.5" /> Firmware v{d.firmware}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Devices;
