import { useState } from "react";
import axios from "axios";

import DashboardLayout from "../../components/dashboard/DashboardLayout";
import TrialBalanceStats from "../../components/accounting/TrialBalanceStats";
import TrialBalanceFilters from "../../components/accounting/TrialBalanceFilters";
import TrialBalanceTable from "../../components/accounting/TrialBalanceTable";

export default function TrialBalancePage() {

  const [trialBalance, setTrialBalance] = useState([]);

  const [stats, setStats] = useState({

    totalLedgers: 0,

    totalDebit: 0,

    totalCredit: 0,

  });

  const generateReport = async () => {

    try {

      const res = await axios.get(

        "http://127.0.0.1:8000/trial-balance"

      );

      setTrialBalance(res.data.trial_balance);

      setStats({

        totalLedgers: res.data.trial_balance.length,

        totalDebit: res.data.total_debit,

        totalCredit: res.data.total_credit,

      });

    }

    catch (err) {

      console.log(err);

      alert("Failed to load Trial Balance");

    }

  };

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-4xl font-bold text-white">

          Trial Balance

        </h1>

        <p className="mt-2 text-gray-400">

          View Debit and Credit balances of all ledgers.

        </p>

      </div>

      <TrialBalanceStats

        totalLedgers={stats.totalLedgers}

        totalDebit={stats.totalDebit}

        totalCredit={stats.totalCredit}

      />

      <TrialBalanceFilters

onGenerate={generateReport}

rows={trialBalance}

totalDebit={stats.totalDebit}

totalCredit={stats.totalCredit}

/>

      <TrialBalanceTable

        rows={trialBalance}

      />

    </DashboardLayout>

  );

}