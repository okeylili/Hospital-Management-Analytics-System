import { useMemo, useState } from "react";
import { hospitalApi } from "../api/hospitalApi";
import { DataTable } from "../components/DataTable";
import { useFetch } from "../hooks/useFetch";

export const ResourcePageFactory = ({ title, resource, columns, criticalRule }) => {
  const [query, setQuery] = useState("");
  const state = useFetch(() => hospitalApi.get(resource), [resource]);
  if (state.loading) return <p>Loading {title}...</p>;
  if (state.error) return <p className="text-red-500">{state.error}</p>;

  const rows = useMemo(() => {
    const raw = state.data || [];
    const filtered = raw.filter((item) => JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));
    return filtered.map((row) => ({
      ...row,
      critical: criticalRule?.(row) ? "Yes" : "No"
    }));
  }, [state.data, query, criticalRule]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <input
          className="rounded-md border px-3 py-2 text-sm"
          placeholder={`Search ${title}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
};
