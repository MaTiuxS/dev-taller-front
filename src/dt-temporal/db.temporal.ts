import {
  BarChart3,
  Calendar,
  // CreditCard,
  FileTerminal,
  LayoutDashboard,
  MessageSquare,
  // Package,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";

const menuitems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    active: true,
    badge: "New",
  },
  {
    id: "analytics",
    label: "Analítica",
    icon: BarChart3,
    subMenu: [
      { id: "overview", label: "Resumen" },
      { id: "reports", label: "Reportes" },
      { id: "insights", label: "Perspectivas" },
    ],
  },
  {
    id: "Users",
    icon: Users,
    label: "Usuarios",
    // count: "2.4k",
    subMenu: [
      { id: "users", label: "Todos los Usuarios" },
      { id: "roles", label: "Permisos " },
      { id: "createUser", label: "Crear usuario" },
    ],
  },
  {
    id: "reservations",
    label: "Reservaciones",
    icon: ShoppingBag,
    subMenu: [
      { id: "allReservations", label: "Todos las Reservaciones" },
      { id: "createCustomer", label: "Crear cliente" },
      { id: "createVehicle", label: "Crear Vehiculo" },
      { id: "appointments", label: "Crear reservación" },
      { id: "customers", label: "Clientes" },
    ],
  },

  // {
  //   id: "inventory",
  //   icon: Package,
  //   label: "Inventario",
  //   count: "847",
  // },
  // {
  //   id: "transactions",
  //   icon: CreditCard,
  //   label: "Transacciones",
  // },
  {
    id: "messages",
    icon: MessageSquare,
    label: "Mensajes",
    Badge: "12",
  },
  {
    id: "calendar",
    icon: Calendar,
    label: "Calendario",
  },
  {
    id: "reports",
    icon: FileTerminal,
    label: "Reportes",
  },
  {
    id: "settings",
    icon: Settings,
    label: "Configuración",
  },
];

export default menuitems;
