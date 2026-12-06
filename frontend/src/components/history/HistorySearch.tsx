import { Search } from "lucide-react";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function HistorySearch({
  search,
  setSearch,
}: Props) {

  return (
    <div className="history-search relative w-full">

      <Search
        className="history-search-icon absolute left-4 top-1/2 -translate-y-1/2"
        size={20}
      />

      <input
        type="text"
        placeholder="Search by issue, location, or image..."
        aria-label="Search detections"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="history-search-input w-full rounded-xl border py-3 pl-12 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
      />

    </div>
  );
}