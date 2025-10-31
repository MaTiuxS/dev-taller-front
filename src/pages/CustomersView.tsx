import { isAxiosError } from "axios";
import { toast, Toaster } from "sonner";
import { api } from "../api/client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type Customer = {
  id: number;
  fullName: string;
  phone: string;
  email?: string | null;
  createdAt?: string;
};

export const CustomersView = () => {
  //   const { data, isLoading, isError } = useQuery({
  //     queryFn: GetCustomersAll,
  //     queryKey: ["customers"],
  //     retry: 2,
  //     refetchOnWindowFocus: false,
  //   });

  //   console.log(data);
  //   console.log(data.data[0].phone);
  //   console.log(data.data[0].email);

  const navigate = useNavigate();
  const qc = useQueryClient();
  const [search, setSearch] = useState("");

  // Carga de clientes (con búsqueda básica)
  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["customers", { search }],
    queryFn: async () => {
      // Ajusta la ruta si tu api.client ya tiene baseURL con /api
      const res = await api.get("/api/customers", {
        params: { search, limit: 100 }, // agrega page/limit si ya lo soportas
      });
      // Soporta retorno { data: [...] } o [...]
      return (Array.isArray(res.data) ? res.data : res.data.data) as Customer[];
    },
    refetchOnWindowFocus: false,
    retry: 2,
  });

  // Eliminar cliente
  const { mutateAsync: deleteCustomer, isPending: deleting } = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/customers/${id}`);
    },
    onSuccess: () => {
      toast.success("Cliente eliminado");
      qc.invalidateQueries({ queryKey: ["customers"] });
    },
    onError: (err) => {
      if (isAxiosError(err) && err.response) {
        const msg =
          err.response.data?.message ||
          err.response.data?.error ||
          "No se pudo eliminar";
        toast.error(msg);
      } else {
        toast.error("Error de red");
      }
    },
  });

  const handleDelete = async (id: number) => {
    const ok = window.confirm(
      "¿Eliminar este cliente? Esta acción no se puede deshacer."
    );
    if (!ok) return;
    await deleteCustomer(id);
  };

  const customers = data ?? [];

  const handleClickNewCustomer = () => {};

  //   traerClientes(s);
  return (
    <>
      <div className="max-w-6xl mx-auto px-4">
        <Toaster richColors position="top-right" />

        {/* Header */}
        <div className="mt-8 mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-black">
              Clientes
            </h1>
            <p className="text-slate-500 text-sm">
              Gestiona tus clientes del taller
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search
                className="absolute left-2 top-2.5 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Buscar por nombre, teléfono, email…"
                className="pl-8 pr-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white text-sm px-3 py-2"
              onClick={() => handleClickNewCustomer()}
            >
              <Plus size={16} /> Nuevo
            </button>
          </div>
        </div>

        {/* Estados */}
        {isLoading && (
          <div className="p-6 text-center text-slate-500">
            Cargando clientes…
          </div>
        )}
        {isError && (
          <div className="p-6 text-center text-rose-600">
            Ocurrió un error al cargar los clientes.
          </div>
        )}

        {/* Tabla */}
        {!isLoading && !isError && (
          <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left text-slate-600">
                  <th className="px-4 py-3 font-semibold">Nombre</th>
                  <th className="px-4 py-3 font-semibold">Teléfono</th>
                  <th className="px-4 py-3 font-semibold">Correo</th>
                  <th className="px-4 py-3 font-semibold">Creado</th>
                  <th className="px-4 py-3 font-semibold text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {customers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-slate-500"
                    >
                      No hay clientes para mostrar.
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => {
                    const created = c.createdAt
                      ? new Date(c.createdAt).toLocaleDateString("es-BO", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—";
                    return (
                      <tr key={c.id} className="border-t hover:bg-slate-50">
                        <td className="px-4 py-3">{c.fullName}</td>
                        <td className="px-4 py-3">{c.phone}</td>
                        <td className="px-4 py-3">{c.email ?? "—"}</td>
                        <td className="px-4 py-3">{created}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs hover:bg-slate-50"
                              onClick={() =>
                                navigate(`/customers/${c.id}/edit`)
                              }
                              title="Editar"
                            >
                              <Pencil size={14} /> Editar
                            </button>
                            <button
                              className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs hover:bg-rose-50 text-rose-600 border-rose-200 disabled:opacity-60"
                              onClick={() => handleDelete(c.id)}
                              disabled={deleting}
                              title="Eliminar"
                            >
                              <Trash2 size={14} /> Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
            {/* Footer pequeño con estado de fetch */}
            <div className="px-4 py-2 text-xs text-slate-400">
              {isFetching ? "Actualizando…" : `Total: ${customers.length}`}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
