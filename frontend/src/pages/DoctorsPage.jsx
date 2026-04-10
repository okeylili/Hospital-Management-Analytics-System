import { ResourcePageFactory } from "./ResourcePageFactory";

export const DoctorsPage = () => (
  <ResourcePageFactory
    title="Doctors"
    resource="doctors"
    columns={[
      { key: "name", label: "Name" },
      { key: "department", label: "Department" },
      { key: "specialization", label: "Specialization" },
      { key: "experience", label: "Experience" }
    ]}
  />
);
