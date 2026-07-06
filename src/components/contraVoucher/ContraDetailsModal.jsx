import { printVoucher } from "../../utils/printVoucher";
import { downloadContraPDF } from "../../utils/pdfVoucher";
export default function ContraDetailsModal({

  open,

  contra,

  onClose,

}) {

  if (!open || !contra) return null;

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

            Contra Voucher

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        {/* Voucher */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Voucher Number

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            CV{String(contra.id).padStart(4, "0")}

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              From Ledger

            </span>

            <span className="text-white">

              {contra.from_ledger_name || contra.from_ledger_id}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              To Ledger

            </span>

            <span className="text-white">

              {contra.to_ledger_name || contra.to_ledger_id}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Company

            </span>

            <span className="text-white">

              {contra.company_name || contra.company_id}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Amount

            </span>

            <span className="text-green-400 font-semibold">

              ₹ {Number(contra.amount).toLocaleString()}

            </span>

          </div>

          <div className="border-b border-gray-700 pb-3">

            <h3 className="text-gray-400">

              Narration

            </h3>

            <p className="mt-2 text-white">

              {contra.narration}

            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">
          <button
    onClick={printVoucher}
    className="bg-green-600 px-5 py-3 rounded-xl text-white"
>
    Print
</button>

<button
    onClick={() => downloadContraPDF(contra)}
    className="bg-purple-600 px-5 py-3 rounded-xl text-white"
>
    Download PDF
</button>

<button
    onClick={onClose}
    className="bg-blue-600 px-5 py-3 rounded-xl text-white"
>
    Close
</button>

        </div>

      </div>

    </div>

  );

}