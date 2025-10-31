import { useEffect, useMemo, useState } from "react";

import { toast, Toaster } from "sonner";
import { api } from "../api/client";

type Customer = { id: number; fullName: string; phone?: string | null };
type Vehicle = {
  id: number;
  plate: string;
  make?: string | null;
  model?: string | null;
};
type Service = { id: number; name: string; durationMinutes?: number };
type Resource = { id: number; name: string; type?: "TECHNICIAN" | "BAY" };

function normalize<T>(payload: any): T[] {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload as T[];
  if (Array.isArray(payload.data)) return payload.data as T[];
  return [];
}

function next30Local(): string {
  const d = new Date();
  d.setSeconds(0, 0);
  const m = d.getMinutes();
  const add = m % 30 === 0 ? 0 : 30 - (m % 30);
  d.setMinutes(m + add);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function CreateAppointmentSimple() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  const [customerId, setCustomerId] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [resourceId, setResourceId] = useState("");
  const [channel, setChannel] = useState<"WEB" | "WHATSAPP" | "PERSONAL">(
    "WEB"
  );
  const [notes, setNotes] = useState("");
  const [startAt, setStartAt] = useState(next30Local());

  // Bootstrap de catálogos
  async function loadCatalogs() {
    setLoading(true);
    try {
      const [c, s, r] = await Promise.all([
        api.get("/api/customers", { params: { limit: 200 } }),
        api.get("/api/services", { params: { isActive: true, limit: 200 } }),
        api.get("/api/resources", { params: { limit: 200 } }),
      ]);
      const cl = normalize<Customer>(c.data);
      const sl = normalize<Service>(s.data);
      const rl = normalize<Resource>(r.data);
      setCustomers(cl);
      setServices(sl);
      setResources(rl);
      if (cl[0]) setCustomerId(String(cl[0].id));
      if (sl[0]) setServiceId(String(sl[0].id));
      if (rl[0]) setResourceId(String(rl[0].id));
    } catch (e) {
      console.error(e);
      toast.error("No se pudo cargar catálogos");
    } finally {
      setLoading(false);
    }
  }

  // Vehículos por cliente
  async function loadVehicles(cid: number) {
    try {
      const v = await api.get("/api/vehicles", {
        params: { customerId: cid, limit: 200 },
      });
      const vl = normalize<Vehicle>(v.data);
      setVehicles(vl);
      setVehicleId(vl[0] ? String(vl[0].id) : "");
    } catch (e) {
      console.error(e);
      setVehicles([]);
      setVehicleId("");
      toast.error("No se pudieron cargar los vehículos del cliente");
    }
  }

  useEffect(() => {
    loadCatalogs();
  }, []);
  useEffect(() => {
    if (customerId) loadVehicles(Number(customerId));
    else {
      setVehicles([]);
      setVehicleId("");
    }
  }, [customerId]);

  const selectedService = useMemo(
    () => services.find((s) => String(s.id) === serviceId),
    [services, serviceId]
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customerId || !vehicleId || !serviceId || !startAt) {
      toast.error("Completa los campos obligatorios");
      return;
    }
    setSubmitting(true);
    try {
      const body = {
        customerId: Number(customerId),
        vehicleId: Number(vehicleId),
        serviceId: Number(serviceId),
        startAt: new Date(startAt).toISOString(), // backend espera ISO
        resourceId: resourceId ? Number(resourceId) : undefined,
        channel,
        notes: notes || null,
      };
      const { data } = await api.post("/api/appointments", body);
      toast.success("Reservación creada");
      console.log("Creada:", data);

      // reset parcial (mantén cliente/vehículo)
      setServiceId(services[0] ? String(services[0].id) : "");
      setResourceId(resources[0] ? String(resources[0].id) : "");
      setChannel("WEB");
      setNotes("");
      setStartAt(next30Local());
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.response?.data?.error ?? "No se pudo crear la reservación"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-sm mt-8">
      <Toaster richColors position="top-right" />
      <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
        Crear reservación
      </h1>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Cliente */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Cliente <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            disabled={loading}
          >
            <option value="">— Selecciona —</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
                {c.phone ? ` • ${c.phone}` : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Vehículo */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Vehículo <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            disabled={!customerId || loading}
          >
            <option value="">— Selecciona —</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.plate} {v.make ?? ""} {v.model ?? ""}
              </option>
            ))}
          </select>
        </div>

        {/* Servicio */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Servicio <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            disabled={loading}
          >
            <option value="">— Selecciona —</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
                {s.durationMinutes ? ` • ${s.durationMinutes} min` : ""}
              </option>
            ))}
          </select>
          {selectedService?.durationMinutes && (
            <p className="text-xs text-slate-500 mt-1">
              Duración estimada: {selectedService.durationMinutes} min
            </p>
          )}
        </div>

        {/* Recurso (opcional) */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Recurso (opcional)
          </label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={resourceId}
            onChange={(e) => setResourceId(e.target.value)}
            disabled={loading}
          >
            <option value="">— Sin asignar —</option>
            {resources.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
                {r.type ? ` • ${r.type}` : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Fecha y hora */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Fecha y hora de inicio <span className="text-rose-500">*</span>
          </label>
          <input
            type="datetime-local"
            className="w-full border rounded-lg px-3 py-2"
            value={startAt}
            onChange={(e) => setStartAt(e.target.value)}
            required
          />
          <p className="text-xs text-slate-500 mt-1">
            Se enviará en ISO al backend (UTC).
          </p>
        </div>

        {/* Canal */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Canal
          </label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={channel}
            onChange={(e) => setChannel(e.target.value as any)}
          >
            <option value="WEB">WEB</option>
            <option value="WHATSAPP">WHATSAPP</option>
            <option value="PERSONAL">PERSONAL</option>
          </select>
        </div>

        {/* Notas */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Notas
          </label>
          <textarea
            className="w-full border rounded-lg px-3 py-2"
            rows={3}
            placeholder="Notas adicionales…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Acciones */}
        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={
              submitting ||
              loading ||
              !customerId ||
              !vehicleId ||
              !serviceId ||
              !startAt
            }
            className={`rounded-lg px-4 py-2 font-semibold text-white ${
              submitting ? "bg-cyan-300" : "bg-cyan-600 hover:bg-cyan-700"
            } disabled:opacity-60`}
          >
            {submitting ? "Creando…" : "Crear reservación"}
          </button>
          <button
            type="button"
            onClick={loadCatalogs}
            disabled={submitting}
            className="rounded-lg border px-4 py-2 hover:bg-slate-50"
          >
            Recargar catálogos
          </button>
        </div>
      </form>
    </div>
  );
}
