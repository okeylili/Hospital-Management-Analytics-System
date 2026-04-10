import { ResourcePageFactory } from "./ResourcePageFactory";

export const AppointmentsPage = () => (
  <ResourcePageFactory
    title="Appointments"
    resource="appointments"
    columns={[
      { key: "_id", label: "ID" },
      { key: "status", label: "Status" },
      { key: "date", label: "Date" }
    ]}
  />
);
