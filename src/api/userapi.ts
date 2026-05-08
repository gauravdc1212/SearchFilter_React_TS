import axios, { type AxiosResponse } from "axios";
import type { UsersResponse } from "../types/user";

const BASE_URL = "https://dummyjson.com";

export const fetchUsers = async (): Promise<UsersResponse> => {
  const response: AxiosResponse<UsersResponse> = await axios.get(
    `${BASE_URL}/users`
  );

  return response.data;
};