import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import CashBookStats from "../../components/accounting/CashBookStats";
import CashBookFilters from "../../components/accounting/CashBookFilters";
import CashBookTable from "../../components/accounting/CashBookTable";

export default function CashBookPage() {

  const [report, setReport] = useState({

    receipts: [],

    payments: [],

    total_receipts: 0,

    total_payments: 0,

    closing_balance: 0,

  });

  const generateReport = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/cash-book"
      );

      setReport(res.data);

    }

    catch (err) {

      console.log(err);

      alert("Unable to load Cash Book");

    }

  };

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Cash Book

        </h1>

        <p className="mt-2 text-gray-400">

          View all cash receipts and payments.

        </p>

      </div>

      <CashBookStats report={report} />

      <CashBookFilters

        report={report}

        onGenerate={generateReport}

      />

      <CashBookTable report={report} />

    </DashboardLayout>

  );

}