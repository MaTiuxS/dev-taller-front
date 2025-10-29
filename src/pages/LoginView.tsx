import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { toast, Toaster } from "sonner";
import { isAxiosError } from "axios";
import type { LoginForm } from "../types";

const LoginView = () => {
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    password: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ defaultValues: initialValues });

  const handleLogin = async (formData: LoginForm) => {
    try {
      const { data } = await api.post("/api/auth/login", formData);

      localStorage.setItem("AUTH_TOKEN", data);
      navigate("/admin/dashboard");
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        toast.error(error.response.data.error);
      }
    }
  };
  return (
    <div>
      <div className="max-w-md mx-auto mt-15 p-6 bg-white rounded-lg shadow-md space-y-6">
        <div className="text-4xl text-black font-bold text-center">
          <h1>Iniciar Sesión</h1>
        </div>
        <Toaster richColors position="top-right" />
        <form
          onSubmit={handleSubmit(handleLogin)}
          className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
        >
          <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="email" className="text-2xl text-slate-500">
              E-mail
            </label>
            <input
              type="email"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-sky-400 outline-none"
              id="email"
              {...register("email", {
                required: "El email es obligatorio",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Formato de email inválido",
                },
              })}
            />
            {errors.email && (
              <div className="text-red-500 mt-1">{errors.email.message}</div>
            )}
          </div>
          <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="password" className="text-2xl text-slate-500">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-sky-400 outline-none"
              {...register("password", {
                required: "La contraseña es obligatoria",
                minLength: {
                  value: 6,
                  message: "La contraseña debe tener al menos 6 caracteres",
                },
              })}
            />
            {errors.password && (
              <div className="text-red-500 mt-1">{errors.password.message}</div>
            )}
          </div>
          <input
            type="submit"
            className="bg-linear-to-r from-purple-600 to-purple-400 p-3 text-lg w-full uppercase text-white rounded-lg font-bold cursor-pointer mt-6"
            value="Iniciar Sesión"
          />
        </form>
      </div>
    </div>
  );
};
export default LoginView;
