import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isAxiosError } from "axios";
import { toast, Toaster } from "sonner";
import { api } from "../api/client";

const schema = z.object({
  plate: z
    .string()
    .min(5, "La placa debe tener al menos 5 caracteres")
    .max(10, "La placa es demasiado larga"),
  make: z.string().min(2, "Marca requerida"),
  model: z.string().min(2, "Modelo requerido"),
  year: z
    .number()
    .int()
    .min(1900, "Año mínimo 1900")
    .max(new Date().getFullYear() + 1, "Año demasiado alto"),
  customerId: z.number().int().positive("Selecciona un cliente válido"),
});

type FormValues = z.infer<typeof schema>;

type Customer = {
  id: number;
  fullName: string;
  phone: string;
};

export default function CreateVehicleView() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      plate: "",
      make: "",
      model: "",
      year: new Date().getFullYear(), // número
      customerId: 0, // número: 0 = “no seleccionado”
    },
    mode: "onTouched",
  });

  // Para habilitar/deshabilitar el submit si no hay cliente seleccionado
  const selectedCustomerId = watch("customerId");

  // Traer clientes para el select
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get("/api/customers", { params: { limit: 200 } });
        // Tu backend devuelve { data, meta } — adaptamos
        const payload = Array.isArray(res.data)
          ? res.data
          : res.data?.data ?? [];
        if (mounted) setCustomers(payload);
      } catch {
        toast.error("Error al cargar los clientes");
      } finally {
        if (mounted) setLoadingCustomers(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    try {
      await api.post("/api/vehicles", values);
      toast.success("Vehículo registrado correctamente");
      reset({
        plate: "",
        make: "",
        model: "",
        year: new Date().getFullYear(),
        customerId: 0,
      });
    } catch (err) {
      if (isAxiosError(err) && err.response) {
        const msg =
          err.response.data?.message ||
          err.response.data?.error ||
          "No se pudo registrar el vehículo";
        toast.error(msg);
      } else {
        toast.error("Error de red");
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      <Toaster richColors position="top-right" />

      {/* Header */}
      <div className="mt-8 mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Registrar vehículo
          </h1>
          <p className="text-slate-500 text-sm">
            Ingresa los datos del vehículo y selecciona un cliente.
          </p>
        </div>
        <Link
          to="/vehicles"
          className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"
        >
          Volver
        </Link>
      </div>

      {/* Form card */}
      <div className="rounded-2xl border bg-white shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold">Datos del vehículo</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-slate-600">Placa</label>
              <input
                {...register("plate")}
                placeholder="Ej: ABC-1234"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.plate && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.plate.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm text-slate-600">Marca</label>
              <input
                {...register("make")}
                placeholder="Ej: Toyota"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.make && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.make.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm text-slate-600">Modelo</label>
              <input
                {...register("model")}
                placeholder="Ej: Corolla"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.model && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.model.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm text-slate-600">Año</label>
              <input
                type="number"
                {...register("year", { valueAsNumber: true })}
                placeholder="Ej: 2024"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.year && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.year.message}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-slate-600">Cliente asignado</label>
              <select
                {...register("customerId", { valueAsNumber: true })}
                defaultValue={0}
                disabled={loadingCustomers}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-sky-400"
              >
                <option value={0} disabled>
                  {loadingCustomers
                    ? "Cargando clientes..."
                    : "Selecciona un cliente"}
                </option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.fullName} ({c.phone})
                  </option>
                ))}
              </select>
              {errors.customerId && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.customerId.message}
                </p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate("/vehicles")}
              className="rounded-lg border px-4 py-2 text-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !selectedCustomerId}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {isSubmitting ? "Guardando..." : "Registrar vehículo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
