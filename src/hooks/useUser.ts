import { useEffect, useState } from "react";
import { fetchUsers } from "../api/userapi";
import type { User } from "../types/user";

export const useUsers = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await fetchUsers();
        setData(res.users);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  return { data, loading };
};
