import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isAxiosError } from "axios";
import { toast, Toaster } from "sonner";
import { api } from "../api/client";
const schema = z.object({
  fullName: z.string().min(3, "Mínimo 3 caracteres").max(120, "Máximo 120"),
  phone: z
    .string()
    .min(6, "Teléfono muy corto")
    .max(20, "Teléfono muy largo")
    .regex(/^[\d+\-\s()]+$/, "Solo números y símbolos + - ( )"),
  email: z
    .string()
    .email("Correo inválido")
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

type FormValues = z.infer<typeof schema>;

const CreateCustomersView = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: "", phone: "", email: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await api.post("/api/customers", values); // <- ajusta a "/customers" si tu baseURL ya tiene /api
      toast.success("Cliente creado");
      reset();
    } catch (err) {
      if (isAxiosError(err) && err.response) {
        const msg =
          err.response.data?.message ||
          err.response.data?.error ||
          "No se pudo crear el cliente";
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
            Crear cliente
          </h1>
          <p className="text-slate-500 text-sm">
            Registra un cliente del taller.
          </p>
        </div>
      </div>

      {/* Card */}
      <div className="rounded-2xl border bg-white shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold">Datos del cliente</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="text-sm text-slate-600">Nombre completo</label>
              <input
                {...register("fullName")}
                placeholder="Ej: Juan Pérez"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm text-slate-600">Teléfono</label>
              <input
                {...register("phone")}
                placeholder="+591 7XX XXX XX"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm text-slate-600">
                Correo (opcional)
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="correo@dominio.com"
                autoComplete="off"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {isSubmitting ? "Guardando..." : "Crear cliente"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCustomersView;
