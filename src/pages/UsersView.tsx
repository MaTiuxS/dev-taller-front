import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/api";

export const UsersView = () => {
  const { data, isLoading, isError } = useQuery({
    queryFn: getUsers,
    queryKey: ["users"],
    retry: 2,
    refetchOnWindowFocus: false,
  });

  console.log(data);

  return (
    <>
      <h1 className="text-4xl text-black font-bold text-center mt-10">
        Usuarios
      </h1>
    </>
  );
};
