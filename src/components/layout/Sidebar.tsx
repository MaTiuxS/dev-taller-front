import { Car, ChevronDown } from "lucide-react";
import menuitems from "../../dt-temporal/db.temporal";
import type { TUser } from "../../api/api";
export const Sidebar = ({
  data,
  setLinks,
}: {
  data: TUser;
  setLinks: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const { name, email, roluser } = data;

  const handleLink = (e: string) => {
    if (
      e === "createUser" ||
      e === "dashboard" ||
      e === "users" ||
      e === "customers" ||
      e === "createCustomer" ||
      e === "createVehicle" ||
      e === "appointments" ||
      e === "allReservations"
    ) {
      setLinks(e);
    }
  };
  return (
    <>
      <div className=" w-72 transition duration-300 easy-in-out bg-white/80 dark:bg-sky-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10">
        {/* logo */}
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-linear-to-r  from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Car className="w-6 h-6 text-white" />
            </div>

            {/* Condicional Rendering */}
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                CardozoMotors
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Admin Panel
              </p>
            </div>
          </div>
        </div>
        {/* Navigation display dynamic menus */}
        <nav className="flex-1 p-4 space-y-0 overflow-y-auto">
          {menuitems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => handleLink(item.id)}
                className="w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200"
              >
                <div className="flex items-center space-x-3 dark:text-white">
                  <item.icon className="w-5 h-5" />
                  <>
                    <span className="font-medium ml-2">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-1 text-xs bg-red-400 dark:bg-red-500 text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                    {/* {item.count && (
                      <span className="px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                        {item.count}
                      </span>
                    )} */}
                  </>
                </div>

                {item.subMenu && (
                  <ChevronDown className="w-4 h-4 transition-transform" />
                )}
              </button>

              {/* Submenu items */}
              <div className="ml-8 mt-2 space-y-1">
                {item.subMenu &&
                  item.subMenu.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleLink(subItem.id)}
                      className="w-full text-left p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      {subItem.label}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </nav>
        {/* User profile */}
        <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <img
              src="/logo.cardozo.png"
              alt="User"
              className="w-10 h-10 rounded-full ring-2 ring-blue-500"
            />
            <div className="flex-1 min-w-0">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                  {email}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  {roluser.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
