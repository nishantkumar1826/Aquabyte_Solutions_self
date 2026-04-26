import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useDevices, deviceStore } from "@/hooks/useDevices";
import { Cpu, Plus, Search, Trash2, X } from "lucide-react";
import { toast } from "sonner";

const Admin = () => {
  const { devices, loading } = useDevices();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    location: "",
    status: "online" as "online" | "offline",
    battery: 100,
    firmware: "2.4.1",
  });

  useEffect(() => {
    document.title = "Admin — AquaByte";
  }, []);

  const filtered = devices.filter(
    (d) =>
      d.name.toLowerCase().includes(q.toLowerCase()) ||
      d.location.toLowerCase().includes(q.toLowerCase()),
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.location.trim()) {
      toast.error("Name and location are required");
      return;
    }
    const created = deviceStore.add({
      name: form.name.trim(),
      location: form.location.trim(),
      status: form.status,
      battery: Number(form.battery) || 0,
      firmware: form.firmware.trim() || "2.4.1",
    });
    toast.success(`${created.name} registered`);
    setForm({ name: "", location: "", status: "online", battery: 100, firmware: "2.4.1" });
    setOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Remove ${name} from the fleet?`)) return;
    deviceStore.remove(id);
    toast.success(`${name} removed`);
  };

  return (
    <div className="min-h-screen bg-[var(--gradient-surface)]">
      <Navbar />
      <main className="container py-8 space-y-6">
        <header className="flex items-end justify-between flex-wrap gap-4 animate-fade-in">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Admin Console</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage devices, firmware, and integrations
            </p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 gradient-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg shadow-[var(--shadow-glow)] hover:opacity-95 transition-all"
          >
            <Plus className="h-4 w-4" /> Register device
          </button>
        </header>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              <h2 className="text-base font-semibold tracking-tight">Device Fleet</h2>
              <span className="text-xs text-muted-foreground ml-2">
                {devices.length} total · {devices.filter((d) => d.status === "online").length} online
              </span>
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

          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="px-2 py-3 font-medium">Device</th>
                  <th className="px-2 py-3 font-medium">Location</th>
                  <th className="px-2 py-3 font-medium">Status</th>
                  <th className="px-2 py-3 font-medium">Battery</th>
                  <th className="px-2 py-3 font-medium">Firmware</th>
                  <th className="px-2 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <tr key={i} className="border-b border-border">
                      <td colSpan={6} className="px-2 py-4">
                        <div className="h-6 bg-muted/50 rounded animate-pulse-soft" />
                      </td>
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-2 py-10 text-center text-sm text-muted-foreground">
                      No devices found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((d) => (
                    <tr
                      key={d.id}
                      className="border-b border-border last:border-0 hover:bg-secondary/40 transition-colors"
                    >
                      <td className="px-2 py-3.5">
                        <div className="font-medium">{d.name}</div>
                        <div className="text-xs text-muted-foreground">{d.id}</div>
                      </td>
                      <td className="px-2 py-3.5 text-muted-foreground">{d.location}</td>
                      <td className="px-2 py-3.5">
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
                      </td>
                      <td className="px-2 py-3.5 tabular-nums">{d.battery}%</td>
                      <td className="px-2 py-3.5 text-muted-foreground tabular-nums">v{d.firmware}</td>
                      <td className="px-2 py-3.5 text-right">
                        <button
                          onClick={() => handleDelete(d.id, d.name)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-2.5 py-1.5 rounded-md transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            className="card-surface p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold tracking-tight">Register Device</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Boiler Room Sensor"
                  className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Building C · Floor 2"
                  className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value as "online" | "offline" })
                    }
                    className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Battery %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={form.battery}
                    onChange={(e) => setForm({ ...form, battery: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 tabular-nums"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Firmware</label>
                  <input
                    value={form.firmware}
                    onChange={(e) => setForm({ ...form, firmware: e.target.value })}
                    className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 tabular-nums"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 gradient-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg shadow-[var(--shadow-glow)] hover:opacity-95 transition-all"
                >
                  <Plus className="h-4 w-4" /> Add device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
