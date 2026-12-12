export type Service = { id: number; title: string; segment: string; description: string; features: string; price: string; active: boolean };
export type Project = { id: number; title: string; client: string; segment: string; summary: string; result: string };
export type Lead = { id: number; createdAt: string; name: string; email: string; phone: string; company: string; segment: string; message: string; status: string };
type Tables = { services: Service; projects: Project; leads: Lead };

async function call<T>(body: Record<string, unknown>): Promise<T> {
  const url = process.env.SHEETS_URL, key = process.env.SHEETS_KEY;
  if (!url || !key) throw new Error("https://script.google.com/macros/s/AKfycbwr_oG_zDmydKN_fg95cuil9tP6X-_jBSTo6TBlGgrtWnJ25Jz8LG-wS9QrEbGEFrtz/exec / Blackberry123");
  const res = await fetch(url, {
    method: "POST", redirect: "follow", cache: "no-store",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // text/plain: Apps Script tidak butuh preflight CORS
    body: JSON.stringify({ key, ...body }),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error ?? "Gagal mengakses Google Sheets");
  return json.data as T;
}

export const sheets = {
  list: <K extends keyof Tables>(sheet: K) => call<Tables[K][]>({ action: "list", sheet }),
  create: <K extends keyof Tables>(sheet: K, data: Partial<Tables[K]>) => call<Tables[K]>({ action: "create", sheet, data }),
  update: <K extends keyof Tables>(sheet: K, id: number, data: Partial<Tables[K]>) => call<Tables[K]>({ action: "update", sheet, id, data }),
  remove: (sheet: keyof Tables, id: number) => call<boolean>({ action: "delete", sheet, id }),
};
