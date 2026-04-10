import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { hospitalApi } from "../api/hospitalApi";
import { DataTable } from "../components/DataTable";
import { StatCard } from "../components/StatCard";
import { useFetch } from "../hooks/useFetch";

export const DashboardPage = () => {
  const [filters, setFilters] = useState({ startDate: "", endDate: "" });
  const dashboard = useFetch(() => hospitalApi.getDashboard(), [], 15000);
  const revenue = useFetch(() => hospitalApi.getRevenue(), [], 15000);
  const diseases = useFetch(() => hospitalApi.getDiseaseStats(), [], 15000);
  const byDepartment = useFetch(() => hospitalApi.getPatientsPerDepartment(filters), [filters.startDate, filters.endDate]);

  if (dashboard.loading) return <p>Loading dashboard...</p>;
  if (dashboard.error) return <p className="text-red-500">{dashboard.error}</p>;

  const totals = dashboard.data.totals;
  const topDoctors = dashboard.data.topDoctors;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <StatCard label="Total Patients" value={totals.patients} />
        <StatCard label="Total Doctors" value={totals.doctors} />
        <StatCard label="Appointments" value={totals.appointments} />
        <StatCard label="Revenue" value={`$${totals.revenue}`} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <h3 className="mb-3 font-semibold">Monthly Patient Growth</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dashboard.data.monthlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="count" stroke="#0ea5e9" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <h3 className="mb-3 font-semibold">Revenue by Department</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenue.data?.revenueByDepartment || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <h3 className="mb-3 font-semibold">Most Common Diseases</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={diseases.data || []} dataKey="count" nameKey="diagnosis" outerRadius={100} fill="#6366f1" />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="mb-3 flex items-end gap-2">
            <div>
              <label className="text-xs">Start Date</label>
              <input className="ml-2 rounded border px-2 py-1 text-sm" type="date" value={filters.startDate} onChange={(e) => setFilters((f) => ({ ...f, startDate: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs">End Date</label>
              <input className="ml-2 rounded border px-2 py-1 text-sm" type="date" value={filters.endDate} onChange={(e) => setFilters((f) => ({ ...f, endDate: e.target.value }))} />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byDepartment.data || []}>
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalPatients" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <DataTable
        columns={[
          { key: "doctorName", label: "Doctor" },
          { key: "department", label: "Department" },
          { key: "patientsHandled", label: "Patients" },
          { key: "successRate", label: "Success Rate (%)" }
        ]}
        rows={topDoctors}
      />
    </div>
  );
};
