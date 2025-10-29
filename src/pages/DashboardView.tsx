// src/pages/dashboard/Dashboard.tsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

type KPI = { label: string; value: number; hint?: string; tone: string };
type ServiceStat = { name: string; count: number };
type DayStat = { day: string; appointments: number };
type ResourceUtil = { name: string; percent: number };
type RecentAppt = {
  id: number;
  time: string;
  customer: string;
  vehicle: string;
  service: string;
  status:
    | "PENDIENTE"
    | "CONFIRMADA"
    | "EN_PROCESO"
    | "COMPLETADA"
    | "CANCELADA";
};

const kpis: KPI[] = [
  {
    label: "Citas hoy",
    value: 18,
    hint: "+12% vs ayer",
    tone: "from-emerald-500 to-emerald-600",
  },
  {
    label: "Pendientes",
    value: 7,
    hint: "Revisa confirmación",
    tone: "from-sky-500 to-sky-600",
  },
  {
    label: "En proceso",
    value: 3,
    hint: "Bahías ocupadas",
    tone: "from-amber-500 to-amber-600",
  },
  {
    label: "Canceladas",
    value: 2,
    hint: "-1 vs ayer",
    tone: "from-rose-500 to-rose-600",
  },
];

const topServices: ServiceStat[] = [
  { name: "Cambio aceite", count: 24 },
  { name: "Alineación", count: 18 },
  { name: "Balanceo", count: 14 },
  { name: "Frenos", count: 11 },
  { name: "Batería", count: 7 },
];

const weekLoad: DayStat[] = [
  { day: "Lun", appointments: 12 },
  { day: "Mar", appointments: 15 },
  { day: "Mié", appointments: 18 },
  { day: "Jue", appointments: 16 },
  { day: "Vie", appointments: 21 },
  { day: "Sáb", appointments: 9 },
];

const resources: ResourceUtil[] = [
  { name: "Bahía 1", percent: 82 },
  { name: "Bahía 2", percent: 64 },
  { name: "Técnico A", percent: 73 },
  { name: "Técnico B", percent: 41 },
];

const recent: RecentAppt[] = [
  {
    id: 1012,
    time: "08:30",
    customer: "Laura Díaz",
    vehicle: "Corolla ABC-123",
    service: "Cambio aceite",
    status: "CONFIRMADA",
  },
  {
    id: 1013,
    time: "09:00",
    customer: "J. Martínez",
    vehicle: "Civic JKL-456",
    service: "Frenos",
    status: "EN_PROCESO",
  },
  {
    id: 1014,
    time: "10:15",
    customer: "C. Pérez",
    vehicle: "Ranger MNO-789",
    service: "Alineación",
    status: "PENDIENTE",
  },
  {
    id: 1015,
    time: "11:00",
    customer: "A. Suárez",
    vehicle: "Yaris PQR-321",
    service: "Balanceo",
    status: "CANCELADA",
  },
  {
    id: 1016,
    time: "11:30",
    customer: "S. Ortega",
    vehicle: "Kicks STU-654",
    service: "Batería",
    status: "COMPLETADA",
  },
];

function StatusBadge({ s }: { s: RecentAppt["status"] }) {
  const map: Record<RecentAppt["status"], string> = {
    PENDIENTE: "bg-slate-100 text-slate-700",
    CONFIRMADA: "bg-emerald-100 text-emerald-700",
    EN_PROCESO: "bg-amber-100 text-amber-700",
    COMPLETADA: "bg-sky-100 text-sky-700",
    CANCELADA: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[s]}`}>
      {s}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6 scroll-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Resumen operativo del día
          </h1>
          {/* <p className="text-slate-500">Resumen operativo del día</p> */}
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded-xl border text-sm">Hoy</button>
          <button className="px-3 py-2 rounded-xl border text-sm">
            Semana
          </button>
          <button className="px-3 py-2 rounded-xl bg-slate-900 text-white text-sm">
            Exportar
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="bg-white rounded-2xl border shadow-sm overflow-hidden"
          >
            <div className={`h-1.5 w-full bg-linear-to-r ${k.tone}`} />
            <div className="p-5">
              <div className="text-sm text-slate-500">{k.label}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <div className="text-3xl font-semibold">{k.value}</div>
                {k.hint && (
                  <div className="text-xs text-slate-400">{k.hint}</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Appointments per day */}
        <div className="bg-white rounded-2xl border shadow-sm p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Citas por día (semana)</h3>
            <span className="text-xs text-slate-500">08:00–18:00</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={weekLoad}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="appointments"
                  strokeWidth={2}
                  dot
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top services */}
        <div className="bg-white rounded-2xl border shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Top servicios (30 días)</h3>
            <span className="text-xs text-slate-500">por cantidad</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topServices}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Utilization + Recent */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Resource utilization */}
        <div className="bg-white rounded-2xl border shadow-sm p-5">
          <h3 className="font-semibold mb-4">Utilización de recursos (hoy)</h3>
          <div className="space-y-4">
            {resources.map((r) => (
              <div key={r.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{r.name}</span>
                  <span className="text-slate-500">{r.percent}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full">
                  <div
                    className="h-2 rounded-full bg-linear-to-r from-sky-500 to-indigo-500"
                    style={{ width: `${r.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent appointments */}
        <div className="bg-white rounded-2xl border shadow-sm p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Citas recientes</h3>
            <button className="text-sm px-3 py-1.5 rounded-lg border">
              Ver todo
            </button>
          </div>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2 pr-3">Hora</th>
                  <th className="py-2 pr-3">Cliente</th>
                  <th className="py-2 pr-3">Vehículo</th>
                  <th className="py-2 pr-3">Servicio</th>
                  <th className="py-2 pr-3">Estado</th>
                  <th className="py-2 pr-3 text-right">ID</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((a) => (
                  <tr key={a.id} className="border-t">
                    <td className="py-2 pr-3">{a.time}</td>
                    <td className="py-2 pr-3">{a.customer}</td>
                    <td className="py-2 pr-3 text-slate-600">{a.vehicle}</td>
                    <td className="py-2 pr-3">{a.service}</td>
                    <td className="py-2 pr-3">
                      <StatusBadge s={a.status} />
                    </td>
                    <td className="py-2 pr-3 text-right text-slate-500">
                      #{a.id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
