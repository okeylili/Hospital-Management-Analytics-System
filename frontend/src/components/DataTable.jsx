export const DataTable = ({ columns, rows = [] }) => (
  <div className="overflow-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-100 dark:bg-slate-800">
        <tr>
          {columns.map((c) => (
            <th key={c.key} className="px-4 py-3 font-semibold">{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx} className="border-t border-slate-200 dark:border-slate-800">
            {columns.map((c) => <td key={c.key} className="px-4 py-3">{row[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
