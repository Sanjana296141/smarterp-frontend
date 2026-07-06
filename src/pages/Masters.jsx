import DashboardLayout from "../components/dashboard/DashboardLayout";
import MastersGrid from "../components/masters/MastersGrid";

export default function Masters() {
  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold text-white">
        Masters
      </h1>

      <p className="text-gray-400 mt-2">
        Create and manage your business master data.
      </p>

      <MastersGrid />

    </DashboardLayout>
  );
}