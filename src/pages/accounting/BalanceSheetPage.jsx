import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import BalanceSheetStats from "../../components/accounting/BalanceSheetStats";
import BalanceSheetFilters from "../../components/accounting/BalanceSheetFilters";
import BalanceSheetTable from "../../components/accounting/BalanceSheetTable";

export default function BalanceSheetPage() {

  const [report, setReport] = useState({

    assets: [],

    liabilities: [],

    total_assets: 0,

    total_liabilities: 0,

  });

  const generateReport = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/balance-sheet"
      );

      setReport(res.data);

    }

    catch (err) {

      console.log(err);

      alert("Unable to load Balance Sheet");

    }

  };

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Balance Sheet

        </h1>

        <p className="mt-2 text-gray-400">

          View Assets and Liabilities.

        </p>

      </div>

      <BalanceSheetStats report={report} />

      <BalanceSheetFilters

        report={report}

        onGenerate={generateReport}

      />

      <BalanceSheetTable report={report} />

    </DashboardLayout>

  );

}