interface Props {
  filter: string;
  setFilter: (value: string) => void;
  issues: string[];
}

export default function HistoryFilters({ filter, setFilter, issues }: Props) {
  return (
    <label className="history-filter-label">
      <span className="sr-only">Filter by detected issue</span>
      <select
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        className="history-filter"
      >
        <option value="All">All detections</option>
        {issues.map((issue) => (
          <option value={issue} key={issue}>{issue}</option>
        ))}
      </select>
    </label>
  );
}