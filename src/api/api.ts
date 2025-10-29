export type TUser = {
  name: string;
  email: string;
  password: string;
  roluser: { id: number; name: string };
};

import { isAxiosError } from "axios";
import { api } from "./client";

export async function getUser() {
  try {
    const { data } = await api.get<TUser>("/api/auth/users");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(`Error ${error.response.status}: ${error.response.data}`);
    }
  }
}

export async function getUsers() {
  try {
    const { data } = await api.get<TUser[]>("/api/users");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(`Error ${error.response.status}: ${error.response.data}`);
    }
  }
}
