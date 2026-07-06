import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import BankBookStats from "../../components/accounting/BankBookStats";
import BankBookFilters from "../../components/accounting/BankBookFilters";
import BankBookTable from "../../components/accounting/BankBookTable";

export default function BankBookPage() {

  const [report, setReport] = useState({

    bank_book: [],

    total_receipts: 0,

    total_payments: 0,

    closing_bank_balance: 0,

  });

  const generateReport = async () => {

    try {

      const res = await axios.get(

        "http://127.0.0.1:8000/bank-book"

      );

      setReport(res.data);

    }

    catch (err) {

      console.log(err);

      alert("Unable to load Bank Book");

    }

  };

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Bank Book

        </h1>

        <p className="mt-2 text-gray-400">

          View all Bank receipts and payments.

        </p>

      </div>

      <BankBookStats report={report} />

      <BankBookFilters

        report={report}

        onGenerate={generateReport}

      />

      <BankBookTable report={report} />

    </DashboardLayout>

  );

}