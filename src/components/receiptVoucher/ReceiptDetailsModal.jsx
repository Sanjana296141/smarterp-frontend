import { printVoucher } from "../../utils/printVoucher";
import { downloadReceiptPDF } from "../../utils/pdfVoucher";

export default function ReceiptDetailsModal({

  open,

  receipt,

  onClose,

}) {

  if (!open || !receipt) return null;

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

            Receipt Voucher

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        {/* Voucher Number */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Voucher Number

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            RV{String(receipt.id).padStart(4, "0")}

          </p>

        </div>

        {/* Date */}

        <div className="mt-6">

          <h3 className="text-gray-400">

            Date

          </h3>

          <p className="mt-2 text-white">

            {

              receipt.created_at

                ? new Date(receipt.created_at).toLocaleString()

                : "-"

            }

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          {/* Debit Ledger */}

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Debit Ledger

            </span>

            <span className="text-white">

              {receipt.debit_ledger_name}

            </span>

          </div>

          {/* Credit Ledger */}

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Credit Ledger

            </span>

            <span className="text-white">

              {receipt.credit_ledger_name}

            </span>

          </div>

          {/* Amount */}

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Amount

            </span>

            <span className="text-green-400 font-semibold">

              ₹ {Number(receipt.amount).toLocaleString()}

            </span>

          </div>

          {/* Company */}

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Company

            </span>

            <span className="text-white">

              {receipt.company_name}

            </span>

          </div>

          {/* Narration */}

          <div className="border-b border-gray-700 pb-3">

            <h3 className="text-gray-400">

              Narration

            </h3>

            <p className="mt-2 text-white">

              {receipt.narration}

            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">

          <button

            onClick={printVoucher}

            className="
            rounded-xl
            bg-green-600
            hover:bg-green-700
            px-6
            py-3
            text-white
            "

          >

            Print

          </button>

          <button

            onClick={() => downloadReceiptPDF(receipt)}

            className="
            rounded-xl
            bg-purple-600
            hover:bg-purple-700
            px-6
            py-3
            text-white
            "

          >

            Download PDF

          </button>

          <button

            onClick={onClose}

            className="
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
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