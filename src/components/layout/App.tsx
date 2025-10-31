import { useQuery } from "@tanstack/react-query";
import Dashboard from "../../pages/DashboardView";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { getUser } from "../../api/api";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import { CreatedUser } from "../../pages/CreatedUser";
import { Toaster } from "sonner";
import { UsersView } from "../../pages/UsersView";
import { CustomersView } from "../../pages/CustomersView";
import CreateCustomersView from "../../pages/CreateCustomersView";
import CreateVehicleView from "../../pages/CreateVehicle";
import AppointmentsListPage from "../../pages/ReservationView";
import CreateAppointmentView from "../../pages/AppointmensView";

export const App = () => {
  const [links, setLinks] = useState("dashboard");
  const { data, isLoading, isError } = useQuery({
    queryFn: getUser,
    queryKey: ["user"],
    retry: 2,
    refetchOnWindowFocus: false,
  });

  // console.log(data);

  if (isLoading) return "Cargando...";

  if (isError) return <Navigate to="/auth/login" />;

  if (!data) return <Navigate to="/auth/login" />;
  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-blue-50 to-indigo-50 dark:from-sky-900 dark:via-slate-800 dark:to-slate-900 translate-all duration-500">
      <div className="flex h-screen overflow-hidden">
        <Sidebar data={data} setLinks={setLinks} />
        <div className="flex-1 flex flex-col overflow-y-auto">
          <Header data={data} />
          {links === "dashboard" && <Dashboard />}
          {links === "createUser" && <CreatedUser />}
          {links === "users" && <UsersView />}
          {links === "customers" && <CustomersView />}
          {links === "createCustomer" && <CreateCustomersView />}
          {links === "createVehicle" && <CreateVehicleView />}
          {links === "appointments" && <CreateAppointmentView />}
          {links === "allReservations" && <AppointmentsListPage />}
        </div>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
};
