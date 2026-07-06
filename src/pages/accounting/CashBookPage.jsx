import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import CashBookStats from "../../components/accounting/CashBookStats";
import CashBookFilters from "../../components/accounting/CashBookFilters";
import CashBookTable from "../../components/accounting/CashBookTable";

export default function CashBookPage() {

  const [report, setReport] = useState({
    cash_book: [],
    total_receipt: 0,
    total_payment: 0,
    closing_cash: 0,
  });

  const generateReport = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/cash-book");
      setReport(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-white">
        Cash Book
      </h1>

      <CashBookStats report={report} />

      <CashBookFilters
        report={report}
        onGenerate={generateReport}
      />

      <CashBookTable report={report} />
    </DashboardLayout>
  );
}