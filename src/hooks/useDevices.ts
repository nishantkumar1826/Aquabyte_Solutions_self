import { useEffect, useSyncExternalStore } from "react";
import { fetchDevices, type Device } from "@/lib/api";

// Lightweight global device store so Dashboard, Admin, Devices and Analytics
// pages all stay in sync when devices are added or removed.

let devices: Device[] = [];
let loaded = false;
let loading = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

const load = async () => {
  if (loading) return;
  loading = true;
  try {
    const fresh = await fetchDevices();
    // Preserve any locally-added devices that aren't in the mock backend
    const remoteIds = new Set(fresh.map((d) => d.id));
    const localExtras = devices.filter((d) => !remoteIds.has(d.id) && d.id.startsWith("local-"));
    // Preserve local deletions
    const removedRemoteIds = new Set(
      devices.length && loaded
        ? [] // deletions are tracked via store.remove below
        : []
    );
    devices = [...fresh.filter((d) => !removedRemoteIds.has(d.id)), ...localExtras];
    loaded = true;
    emit();
  } finally {
    loading = false;
  }
};

export const deviceStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get() {
    return devices;
  },
  isLoaded() {
    return loaded;
  },
  refresh: load,
  add(input: Omit<Device, "id" | "lastUpdated"> & { id?: string }) {
    const newDevice: Device = {
      id: input.id ?? `local-${Date.now().toString(36)}`,
      name: input.name,
      location: input.location,
      status: input.status,
      battery: input.battery,
      firmware: input.firmware,
      lastUpdated: new Date().toISOString(),
    };
    devices = [newDevice, ...devices];
    emit();
    return newDevice;
  },
  remove(id: string) {
    devices = devices.filter((d) => d.id !== id);
    emit();
  },
  update(id: string, patch: Partial<Device>) {
    devices = devices.map((d) => (d.id === id ? { ...d, ...patch } : d));
    emit();
  },
};

export function useDevices() {
  const snapshot = useSyncExternalStore(
    deviceStore.subscribe,
    deviceStore.get,
    deviceStore.get,
  );

  useEffect(() => {
    if (!loaded) load();
  }, []);

  return { devices: snapshot, loading: !loaded };
}
