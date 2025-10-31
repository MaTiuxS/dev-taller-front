import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/api";

export const UsersView = () => {
  const { data, isLoading, isError } = useQuery({
    queryFn: getUsers,
    queryKey: ["users"],
    retry: 2,
    refetchOnWindowFocus: false,
  });

  const users = Array.isArray(data) ? data : [];

  //   console.log(users);

  return (
    <>
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl text-black font-bold text-center mt-10">
          Usuarios
        </h1>

        {/* Estados de carga / error */}
        {isLoading && (
          <div className="mt-8 text-center text-slate-500">
            Cargando usuarios…
          </div>
        )}
        {isError && (
          <div className="mt-8 text-center text-rose-600">
            Ocurrió un error al cargar los usuarios.
          </div>
        )}

        {/* Tabla */}
        {!isLoading && !isError && (
          <div className="mt-8 overflow-x-auto rounded-xl border bg-white shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left text-slate-600">
                  <th className="px-4 py-3 font-semibold">ID</th>
                  <th className="px-4 py-3 font-semibold">Nombre</th>
                  <th className="px-4 py-3 font-semibold">Correo</th>
                  <th className="px-4 py-3 font-semibold">Rol</th>
                  <th className="px-4 py-3 font-semibold">Creado</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      No hay usuarios para mostrar.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => {
                    const roleName = u.roluser?.name || "—";
                    const created = u.createdAt
                      ? new Date(u.createdAt).toLocaleDateString("es-BO", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—";

                    return (
                      <tr key={u.id} className="border-t hover:bg-slate-50">
                        <td className="px-4 py-3">{u.id}</td>
                        <td className="px-4 py-3">{u.name}</td>
                        <td className="px-4 py-3">{u.email}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded-md text-xs font-medium bg-slate-100">
                            {roleName}
                          </span>
                        </td>
                        <td className="px-4 py-3">{created}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};
