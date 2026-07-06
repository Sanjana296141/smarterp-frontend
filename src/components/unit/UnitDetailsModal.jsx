import { printVoucher } from "../../utils/printVoucher";
import { downloadUnitPDF } from "../../utils/pdfVoucher";

export default function UnitDetailsModal({

  open,

  unit,

  onClose,

}) {

  if (!open || !unit) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div
        className="
        w-[650px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        {/* Header */}

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold text-white">

            Unit Details

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        {/* Unit Number */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Unit Number

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            UN{String(unit.id).padStart(4, "0")}

          </p>

        </div>

        {/* Created */}

        <div className="mt-6">

          <h3 className="text-gray-400">

            Created At

          </h3>

          <p className="mt-2 text-white">

            {

              unit.created_at

                ? new Date(unit.created_at).toLocaleString()

                : "-"

            }

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Unit Name

            </span>

            <span className="text-white">

              {unit.name}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Symbol

            </span>

            <span className="text-blue-400 font-semibold">

              {unit.symbol}

            </span>

          </div>

          <div className="border-b border-gray-700 pb-3">

            <h3 className="text-gray-400">

              Description

            </h3>

            <p className="mt-2 text-white">

              {unit.description || "-"}

            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">

          <button

            onClick={printVoucher}

            className="
            bg-green-600
            hover:bg-green-700
            px-5
            py-3
            rounded-xl
            text-white
            "

          >

            Print

          </button>

          <button

            onClick={() => downloadUnitPDF(unit)}

            className="
            bg-purple-600
            hover:bg-purple-700
            px-5
            py-3
            rounded-xl
            text-white
            "

          >

            Download PDF

          </button>

          <button

            onClick={onClose}

            className="
            bg-blue-600
            hover:bg-blue-700
            px-5
            py-3
            rounded-xl
            text-white
            "

          >

            Close

          </button>

        </div>

      </div>

    </div>

  );

}