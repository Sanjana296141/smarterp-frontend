import {
  printBankBook,
  downloadBankBookPDF,
} from "../../utils/bankBookUtils";

export default function BankBookFilters({

  report,

  onGenerate,

}) {

  return (

    <div className="mt-8 flex flex-wrap gap-4">

      {/* Date */}

      <input

        type="date"

        className="
        bg-[#1F2937]
        border
        border-gray-700
        rounded-xl
        p-3
        text-white
        "

      />

      {/* Generate */}

      <button

        onClick={onGenerate}

        className="
        bg-blue-600
        hover:bg-blue-700
        px-6
        rounded-xl
        text-white
        "

      >

        Generate Report

      </button>

      {/* Print */}

      <button

        onClick={() => printBankBook(report)}

        className="
        bg-green-600
        hover:bg-green-700
        px-6
        rounded-xl
        text-white
        "

      >

        Print

      </button>

      {/* PDF */}

      <button

        onClick={() => downloadBankBookPDF(report)}

        className="
        bg-purple-600
        hover:bg-purple-700
        px-6
        rounded-xl
        text-white
        "

      >

        PDF

      </button>

    </div>

  );

}