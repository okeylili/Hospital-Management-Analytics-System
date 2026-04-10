import { ResourcePageFactory } from "./ResourcePageFactory";

export const TreatmentsPage = () => (
  <ResourcePageFactory
    title="Treatments"
    resource="treatments"
    criticalRule={(row) => row.outcome === "Critical"}
    columns={[
      { key: "diagnosis", label: "Diagnosis" },
      { key: "cost", label: "Cost" },
      { key: "outcome", label: "Outcome" },
      { key: "critical", label: "Critical Patient" }
    ]}
  />
);
