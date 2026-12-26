export type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
};

export type LoginResponse = {
  user: User;
  token: string;
};
