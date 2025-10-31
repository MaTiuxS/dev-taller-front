export type TUser = {
  name: string;
  email: string;
  password: string;
  roluser: { id: number; name: string };
};
export type TCustomer = {
  data: [
    {
      name: string;
      email: string;
      password: string;
      roluser: { id: number; name: string };
    }
  ];
  meta: {
    limit: number;
    page: number;
    total: number;
  };
};
export type TUsers = TUser & {
  createdAt: string;
  id: number;
};

import { isAxiosError } from "axios";
import { api } from "./client";

export async function getUser() {
  try {
    const { data } = await api.get<TUser>("/api/auth/rol");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(`Error ${error.response.status}: ${error.response.data}`);
    }
  }
}

export async function getUsers() {
  try {
    const { data } = await api.get<TUsers[]>("/api/auth/users");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(`Error ${error.response.status}: ${error.response.data}`);
    }
  }
}

export async function GetCustomersAll() {
  try {
    const { data } = await api.get("/api/customers");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(`Error ${error.response.status}: ${error.response.data}`);
    }
  }
}
