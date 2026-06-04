export type Capture = {
  id: string;
  timestamp: string;
  victim: string;
  sourceLab: string;
  payload: string;
  capturedValue: string;
};

const KEY = "secureflow_attacker_captures";

function readRaw(): Capture[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Capture[];
  } catch (e) {
    return [];
  }
}

function writeRaw(items: Capture[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

function makeId() {
  return `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
}

export function addCapture(payload: Omit<Capture, "id" | "timestamp">) {
  const item: Capture = {
    id: makeId(),
    timestamp: new Date().toISOString(),
    ...payload,
  };
  const list = readRaw();
  list.unshift(item);
  writeRaw(list);
  // notify other tabs
  try {
    localStorage.setItem("__secureflow_last_capture", JSON.stringify(item));
  } catch (e) {
    // ignore
  }
  return item;
}

export function getCaptures(): Capture[] {
  return readRaw();
}

export function removeCapture(id: string) {
  const list = readRaw().filter((c) => c.id !== id);
  writeRaw(list);
}

export function clearCaptures() {
  localStorage.removeItem(KEY);
}
