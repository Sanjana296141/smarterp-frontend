import DashboardLayout from "../../components/dashboard/DashboardLayout";
import AccountingSection from "../../components/accounting/AccountingSection";

export default function Accounting() {

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Accounting

        </h1>

        <p className="mt-2 text-gray-400">

          Manage financial statements, books and accounting reports.

        </p>

      </div>

      <AccountingSection />

    </DashboardLayout>

  );

}