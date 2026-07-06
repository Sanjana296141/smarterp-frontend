import DashboardLayout from "../components/dashboard/DashboardLayout";
import TransactionsGrid from "../components/transactions/TransactionsGrid";
import TransactionStats from "../components/transactions/TransactionStats";

export default function Transactions() {

  return (

    <DashboardLayout>

      {/* Heading */}

      <div>

        <h1 className="text-4xl font-bold text-white">

          Transactions

        </h1>

        <p className="mt-2 text-gray-400">

          Create and manage all accounting vouchers.

        </p>

      </div>

      {/* Statistics */}

      <TransactionStats />

      {/* Voucher Grid */}

      <TransactionsGrid />

    </DashboardLayout>

  );

}