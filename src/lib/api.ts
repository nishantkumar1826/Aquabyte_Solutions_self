// Simulated API layer for AquaByte. Mimics fetch() against
// /api/water-data, /api/alerts, /api/devices with realistic latency + jitter.

export interface WaterData {
  flowRate: number; // L/min
  todayUsage: number; // L
  totalUsage: number; // L
  hourly: { time: string; usage: number }[];
  daily: { day: string; usage: number }[];
  updatedAt: string;
}

export interface Alert {
  id: string;
  type: "high_usage" | "spike" | "leak";
  severity: "info" | "warning" | "critical";
  message: string;
  timestamp: string;
  device: string;
}

export interface Device {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline";
  battery: number;
  lastUpdated: string;
  firmware: string;
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
const jitter = (base: number, spread: number) =>
  +(base + (Math.random() - 0.5) * spread).toFixed(2);

const buildHourly = () => {
  const now = new Date();
  return Array.from({ length: 24 }, (_, i) => {
    const d = new Date(now);
    d.setHours(now.getHours() - (23 - i), 0, 0, 0);
    const hr = d.getHours();
    const peak = hr >= 7 && hr <= 9 ? 80 : hr >= 18 && hr <= 21 ? 95 : 35;
    return {
      time: `${String(hr).padStart(2, "0")}:00`,
      usage: jitter(peak, 30),
    };
  });
};

const buildDaily = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({ day, usage: jitter(1200, 600) }));
};

const baseDevices: Device[] = [
  { id: "dev-001", name: "Main Inlet Sensor", location: "Building A · Basement", status: "online", battery: 92, firmware: "2.4.1", lastUpdated: new Date().toISOString() },
  { id: "dev-002", name: "Rooftop Tank Meter", location: "Building A · Roof", status: "online", battery: 78, firmware: "2.4.1", lastUpdated: new Date().toISOString() },
  { id: "dev-003", name: "Garden Flow Meter", location: "Outdoor · Zone 3", status: "offline", battery: 12, firmware: "2.3.8", lastUpdated: new Date(Date.now() - 1000 * 60 * 47).toISOString() },
  { id: "dev-004", name: "Cooling System", location: "Building B · Plant Room", status: "online", battery: 65, firmware: "2.4.1", lastUpdated: new Date().toISOString() },
];

const baseAlerts: Alert[] = [
  { id: "a1", type: "spike", severity: "critical", message: "Sudden flow spike detected — 220 L/min above baseline", device: "Main Inlet Sensor", timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString() },
  { id: "a2", type: "leak", severity: "warning", message: "Continuous low flow during off-hours — possible leak", device: "Rooftop Tank Meter", timestamp: new Date(Date.now() - 1000 * 60 * 26).toISOString() },
  { id: "a3", type: "high_usage", severity: "warning", message: "Daily quota at 87% by 14:00", device: "Cooling System", timestamp: new Date(Date.now() - 1000 * 60 * 95).toISOString() },
  { id: "a4", type: "high_usage", severity: "info", message: "Weekly usage trending +12% vs last week", device: "Main Inlet Sensor", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
];

export async function fetchWaterData(): Promise<WaterData> {
  await delay(350 + Math.random() * 250);
  return {
    flowRate: jitter(42, 18),
    todayUsage: Math.round(jitter(3450, 200)),
    totalUsage: Math.round(jitter(184320, 50)),
    hourly: buildHourly(),
    daily: buildDaily(),
    updatedAt: new Date().toISOString(),
  };
}

export async function fetchAlerts(): Promise<Alert[]> {
  await delay(280 + Math.random() * 200);
  return baseAlerts;
}

export async function fetchDevices(): Promise<Device[]> {
  await delay(300 + Math.random() * 200);
  return baseDevices.map((d) =>
    d.status === "online" ? { ...d, lastUpdated: new Date().toISOString() } : d
  );
}
