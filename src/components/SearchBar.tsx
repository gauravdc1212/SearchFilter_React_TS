type Props = {
  search: string;
  setSearch: (v: string) => void;
};

const SearchBar = ({ search, setSearch }: Props) => {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border p-2 rounded w-full"
    />
  );
};

export default SearchBar;