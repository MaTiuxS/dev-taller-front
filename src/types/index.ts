export type User = {
  name: string;
  email: string;
  id: string;
};

export type LoginForm = Pick<User, "email"> & {
  password: string;
};
