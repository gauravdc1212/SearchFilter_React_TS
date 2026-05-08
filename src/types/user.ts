export type User = {
  id: number;
  firstName: string;
  age: number;
  gender: string;
  bloodGroup: string;
  weight: number;
};

export type UsersResponse = {
  users: User[];
};
