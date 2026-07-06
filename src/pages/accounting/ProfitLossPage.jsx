import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import ProfitLossStats from "../../components/accounting/ProfitLossStats";
import ProfitLossFilters from "../../components/accounting/ProfitLossFilters";
import ProfitLossTable from "../../components/accounting/ProfitLossTable";

export default function ProfitLossPage() {

  const [report, setReport] = useState({

    total_sales: 0,

    total_purchase: 0,

    profit: 0,

  });

  const generateReport = async () => {

    try {

      const res = await axios.get(

        "http://127.0.0.1:8000/profit-loss"

      );

      setReport(res.data);

    }

    catch (err) {

      console.log(err);

      alert("Unable to generate report");

    }

  };

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Profit & Loss

        </h1>

        <p className="text-gray-400 mt-2">

          View Income, Expenses and Net Profit.

        </p>

      </div>

      <ProfitLossStats report={report} />

      <ProfitLossFilters

        report={report}

        onGenerate={generateReport}

      />

      <ProfitLossTable report={report} />

    </DashboardLayout>

  );

}