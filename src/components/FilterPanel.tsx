import type { FilterType } from "../utils/filter";

type Props = {
  filterType: FilterType;
  setFilterType: (v: FilterType) => void;
  filterValue: string;
  setFilterValue: (v: string) => void;
};

const FilterPanel = ({
  filterType,
  setFilterType,
  filterValue,
  setFilterValue,
}: Props) => {
  return (
    <div className="flex gap-3 mt-3">
      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value as FilterType)}
        className="border p-2 rounded"
      >
        <option value="age">Age</option>
        <option value="weight">Weight</option>
        <option value="bloodGroup">Blood Group</option>
      </select>

      <input
        type="text"
        placeholder="Enter value..."
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        className="border p-2 rounded"
      />
    </div>
  );
};

export default FilterPanel;