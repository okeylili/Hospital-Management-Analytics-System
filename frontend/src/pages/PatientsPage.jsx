import { ResourcePageFactory } from "./ResourcePageFactory";

export const PatientsPage = () => (
  <ResourcePageFactory
    title="Patients"
    resource="patients"
    columns={[
      { key: "name", label: "Name" },
      { key: "age", label: "Age" },
      { key: "gender", label: "Gender" },
      { key: "contact", label: "Contact" }
    ]}
  />
);
