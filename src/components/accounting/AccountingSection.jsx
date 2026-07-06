import AccountingCard from "./AccountingCard";

export default function AccountingSection() {

  return (

    <div className="mt-10">

      {/* Financial Statements */}

      <h2 className="text-2xl font-bold text-white">

        Financial Statements

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

        <AccountingCard
          title="Trial Balance"
          description="View Trial Balance"
          icon="📒"
          color="bg-blue-600"
          path="/accounting/trial-balance"
        />

        <AccountingCard
          title="Profit & Loss"
          description="Income & Expenses"
          icon="📈"
          color="bg-green-600"
          path="/accounting/profit-loss"
        />

        <AccountingCard
          title="Balance Sheet"
          description="Assets & Liabilities"
          icon="🏦"
          color="bg-purple-600"
          path="/accounting/balance-sheet"
        />

      </div>

      {/* Books */}

      <h2 className="text-2xl font-bold text-white mt-12">

        Accounting Books

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">

        <AccountingCard
          title="Cash Book"
          description="Cash Transactions"
          icon="💵"
          color="bg-yellow-500"
          path="/accounting/cash-book"
        />

        <AccountingCard
          title="Bank Book"
          description="Bank Transactions"
          icon="🏛️"
          color="bg-cyan-600"
          path="/accounting/bank-book"
        />

        <AccountingCard
          title="Day Book"
          description="Daily Transactions"
          icon="📖"
          color="bg-pink-600"
          path="/accounting/day-book"
        />

    

      </div>

    

    </div>

  );

}