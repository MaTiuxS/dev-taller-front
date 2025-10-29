import { useForm } from "react-hook-form";

import { isAxiosError } from "axios";
import { toast } from "sonner";
import { api } from "../api/client";
type PropsUser = {
  name: string;
  email: string;
  password: string;
  rolId: number;
};
export const CreatedUser = () => {
  const initialValues: PropsUser = {
    name: "",
    email: "",
    password: "",
    rolId: 0,
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: initialValues });

  const handleRegister = async (formData: PropsUser) => {
    try {
      formData.rolId = Number(formData.rolId);

      const { data } = await api.post(`/api/auth/register`, formData);
      toast.success("Usuario creado con éxito");
      reset();
      //   console.log(data);
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        toast.error(error.response.data);
      }
    }
  };

  return (
    <>
      <h1 className="text-4xl text-black font-bold text-center mt-10">
        Crear Usuario
      </h1>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10 container mx-auto max-w-lg mb-10"
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2xl text-slate-500">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            placeholder="Tu Nombre"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("name", {
              required: "El nombre es obligatorio",
            })}
          />
          {errors.name && (
            <span className="text-white bg-red-400 rounded-lg p-2 text-center">
              {errors.name.message}
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email" className="text-2xl text-slate-500">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && (
            <span className="text-white bg-red-400 rounded-lg p-2 text-center">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password" className="text-2xl text-slate-500">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            placeholder="Password de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("password", {
              required: "El password es obligatorio",
              minLength: {
                value: 8,
                message: "El password debe ser minimo de 8 caracteres",
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
                message:
                  "Debe contener al menos una mayúscula, una minúscula, un número y un carácter especial",
              },
            })}
          />
          {errors.password && (
            <span className="text-white bg-red-400 rounded-lg p-2 text-center">
              {errors.password.message}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password" className="text-2xl text-slate-500">
            Tipo de usuario
          </label>
          <select id="user" {...register("rolId", { required: true })}>
            <option value="1" id="1">
              SUPERADMIN
            </option>
            <option value="2" id="2">
              ADMIN
            </option>
          </select>
        </div>
        <input
          type="submit"
          className="bg-linear-to-r from-purple-600 to-purple-400 p-3 text-lg w-full uppercase text-white rounded-lg font-bold cursor-pointer"
          value="Crear Cuenta"
        />
      </form>
    </>
  );
};
