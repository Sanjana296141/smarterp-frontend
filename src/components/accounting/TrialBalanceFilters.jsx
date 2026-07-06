import {

  printTrialBalance,

  downloadTrialBalancePDF

} from "../../utils/trialBalanceUtils";

export default function TrialBalanceFilters({

  onGenerate,

  rows,

  totalDebit,

  totalCredit,

}) {
  return (

    <div className="mt-8 flex gap-4">

      <input

        type="date"

        className="bg-[#1F2937] border border-gray-700 rounded-xl p-3 text-white"

      />

      <button

        onClick={onGenerate}

        className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl text-white"

      >

        Generate Report

      </button>

      <button

onClick={() =>

printTrialBalance(

rows,

totalDebit,

totalCredit

)

}

className="bg-green-600 hover:bg-green-700 px-6 rounded-xl text-white"

>

Print

</button>

      <button

onClick={() =>

downloadTrialBalancePDF(

rows,

totalDebit,

totalCredit

)

}

className="bg-purple-600 hover:bg-purple-700 px-6 rounded-xl text-white"

>

PDF

</button>
    </div>

  );

}