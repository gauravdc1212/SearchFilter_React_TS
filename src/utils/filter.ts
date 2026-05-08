import type { User } from "../types/user";

export type FilterType = "age" | "weight" | "bloodGroup";

export const filterUsers = (
  users: User[],
  search: string,
  filterType: FilterType,
  filterValue: string,
) => {
  return users.filter((user) => {
    const matchSearch = user.firstName
      .toLowerCase()
      .includes(search.toLowerCase());

    let matchFilter = true;

    if (filterType === "age") {
      matchFilter = user.age >= Number(filterValue || 0);
    }

    if (filterType === "weight") {
      matchFilter = user.weight >= Number(filterValue || 0);
    }

    if (filterType === "bloodGroup") {
      matchFilter = user.bloodGroup
        .toLowerCase()
        .includes(filterValue.toLowerCase());
    }

    return matchSearch && matchFilter;
  });
};
