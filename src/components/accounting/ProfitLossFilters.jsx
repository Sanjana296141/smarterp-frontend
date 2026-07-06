import {

  printProfitLoss,

  downloadProfitLossPDF,

} from "../../utils/profitLossUtils";

export default function ProfitLossFilters({

  report,

  onGenerate,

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

          printProfitLoss(report)

        }

        className="bg-green-600 hover:bg-green-700 px-6 rounded-xl text-white"

      >

        Print

      </button>

      <button

        onClick={() =>

          downloadProfitLossPDF(report)

        }

        className="bg-purple-600 hover:bg-purple-700 px-6 rounded-xl text-white"

      >

        PDF

      </button>

    </div>

  );

}