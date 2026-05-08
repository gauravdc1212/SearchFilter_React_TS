import { useMemo, useState } from "react";
import { useUsers } from "../hooks/useUser";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import UserTable from "../components/UserTable";
import ThemeToggle from "../components/ThemeToggle";
import { filterUsers, type FilterType } from "../utils/filter";
import { useDebounce } from "../hooks/useDebounce";

const Home = () => {
  const { data, loading } = useUsers();

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("age");
  const [filterValue, setFilterValue] = useState("");

  const debouncedSearch = useDebounce(search, 4000);
  const debouncedFilterValue = useDebounce(filterValue, 4000);

  // ✅ ADD HERE
  //   console.log("Search:", search);
  //   console.log("Debounced:", debouncedSearch);
  const filteredUsers = useMemo(() => {
    // console.log("Filter executed 🔥");
    return filterUsers(
      data,
      // search,
      debouncedSearch,
      filterType,
      // filterValue
      debouncedFilterValue,
    );
  }, [data, debouncedSearch, filterType, debouncedFilterValue]);
  if (loading) return <Loader />;

  return (
    <div className="p-4 dark:bg-gray-900 dark:text-white min-h-screen">
      <div className="flex justify-between">
        <h1 className="text-xl font-bold">User Dashboard</h1>
        <ThemeToggle />
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <FilterPanel
        filterType={filterType}
        setFilterType={setFilterType}
        filterValue={filterValue}
        setFilterValue={setFilterValue}
      />

      <UserTable users={filteredUsers} />
    </div>
  );
};

export default Home;
