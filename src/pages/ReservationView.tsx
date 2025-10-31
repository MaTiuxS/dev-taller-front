import { useEffect, useState } from "react";

import { toast, Toaster } from "sonner";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { api } from "../api/client";

type Appointment = {
  id: number;
  startAt: string;
  endAt: string;
  status: string;
  channel: string;
  notes?: string | null;
  customer?: { fullName: string; phone?: string };
  vehicle?: { plate: string; make?: string; model?: string };
  service?: { name: string };
  resource?: { name: string };
};

function statusColor(status: string) {
  switch (status) {
    case "PENDIENTE":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    case "CONFIRMADA":
      return "bg-green-100 text-green-800 border-green-300";
    case "EN_PROCESO":
      return "bg-blue-100 text-blue-800 border-blue-300";
    case "COMPLETADA":
      return "bg-emerald-100 text-emerald-800 border-emerald-300";
    case "CANCELADA":
      return "bg-rose-100 text-rose-800 border-rose-300";
    default:
      return "bg-slate-100 text-slate-800 border-slate-300";
  }
}

export default function CreateAppointmentView() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  async function loadAppointments() {
    try {
      setLoading(true);
      const params: any = { limit: 50 };
      if (from) params.from = from;
      if (to) params.to = to;
      const { data } = await api.get("/api/appointments", { params });
      const list = Array.isArray(data) ? data : data.data ?? [];
      setAppointments(list);
    } catch (err) {
      console.error(err);
      toast.error("Error al cargar citas");
    } finally {
      setLoading(false);
    }
  }

  async function cancelAppointment(id: number) {
    if (!confirm("¿Deseas cancelar esta cita?")) return;
    try {
      setRefreshing(true);
      await api.patch(`/api/appointments/${id}`, { status: "CANCELADA" });
      toast.success("Cita cancelada correctamente");
      loadAppointments();
    } catch (err) {
      console.error(err);
      toast.error("No se pudo cancelar la cita");
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  const filtered = appointments.filter((a) => {
    const q = search.toLowerCase();
    return (
      a.customer?.fullName?.toLowerCase().includes(q) ||
      a.vehicle?.plate?.toLowerCase().includes(q) ||
      a.service?.name?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Toaster richColors position="top-right" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Gestión de Citas</h1>
        <div className="flex flex-wrap gap-2 mt-3 md:mt-0">
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <button
            onClick={loadAppointments}
            className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700"
          >
            Filtrar
          </button>
          <button
            onClick={() => {
              setFrom("");
              setTo("");
              loadAppointments();
            }}
            className="px-3 py-2 border rounded-lg hover:bg-slate-50"
          >
            Limpiar
          </button>
        </div>
      </div>

      {/* Buscador */}
      <div className="mb-5 flex justify-between items-center gap-2">
        <input
          type="text"
          placeholder="Buscar por cliente, vehículo o servicio..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />
        <button
          onClick={loadAppointments}
          className="bg-slate-100 border px-3 py-2 rounded-lg text-sm hover:bg-slate-200"
        >
          🔄
        </button>
      </div>

      {/* Lista de Citas */}
      {loading ? (
        <div className="text-center text-slate-500 py-10">
          Cargando citas...
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-slate-500 py-10">
          No hay citas registradas.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <div
              key={a.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="px-4 py-3 flex justify-between items-center border-b">
                <span
                  className={`text-xs font-semibold border px-2 py-1 rounded-full ${statusColor(
                    a.status
                  )}`}
                >
                  {a.status}
                </span>
                <span className="text-xs text-slate-500">{a.channel}</span>
              </div>

              <div className="p-4 space-y-3">
                {/* Cliente */}
                <div>
                  <p className="font-medium text-slate-800">
                    {a.customer?.fullName ?? "—"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {a.customer?.phone ?? "—"}
                  </p>
                </div>

                {/* Vehículo */}
                <div className="text-sm text-slate-600">
                  <strong>Vehículo:</strong>{" "}
                  {a.vehicle
                    ? `${a.vehicle.plate} ${a.vehicle.make ?? ""} ${
                        a.vehicle.model ?? ""
                      }`
                    : "—"}
                </div>

                {/* Servicio */}
                <div className="text-sm text-slate-600">
                  <strong>Servicio:</strong> {a.service?.name ?? "—"}
                </div>

                {/* Fecha */}
                <div className="text-sm text-slate-600">
                  <strong>Horario:</strong>{" "}
                  {format(new Date(a.startAt), "dd MMM yyyy HH:mm", {
                    locale: es,
                  })}
                  {" — "}
                  {a.endAt
                    ? format(new Date(a.endAt), "HH:mm", { locale: es })
                    : "sin hora fin"}
                </div>

                {/* Recurso */}
                <div className="text-sm text-slate-600">
                  <strong>Asignado a:</strong> {a.resource?.name ?? "—"}
                </div>

                {/* Notas */}
                {a.notes && (
                  <div className="text-xs text-slate-500 italic border-l-2 border-slate-200 pl-2">
                    {a.notes}
                  </div>
                )}
              </div>

              <div className="border-t px-4 py-3 flex justify-between items-center bg-slate-50">
                <button
                  onClick={() => toast.info(`Detalle cita #${a.id}`)}
                  className="text-sm text-sky-600 hover:text-sky-800 font-medium"
                >
                  Ver detalle
                </button>

                {a.status !== "CANCELADA" && a.status !== "COMPLETADA" && (
                  <button
                    onClick={() => cancelAppointment(a.id)}
                    disabled={refreshing}
                    className="text-sm text-rose-600 hover:text-rose-800 font-medium"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
