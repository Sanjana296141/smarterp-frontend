import DashboardLayout from "../../components/dashboard/DashboardLayout";
import InventorySection from "../../components/inventory/InventorySection";

export default function Inventory() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Inventory
        </h1>

        <p className="mt-2 text-gray-400">
          Manage Inventory Masters, Transactions and Reports
        </p>
      </div>

      <InventorySection />
    </DashboardLayout>
  );
}