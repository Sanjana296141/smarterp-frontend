import { printVoucher } from "../../utils/printVoucher";
import { downloadCreditNotePDF } from "../../utils/pdfVoucher";

export default function CreditNoteDetailsModal({

  open,

  note,

  onClose,

}) {

  if (!open || !note) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div
        className="
        w-[700px]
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

            Credit Note

          </h2>

          <button

            onClick={onClose}

            className="text-gray-400 hover:text-white text-2xl"

          >

            ✕

          </button>

        </div>

        {/* Credit Note Number */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Credit Note Number

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            CN{String(note.id).padStart(4, "0")}

          </p>

        </div>

        {/* Date */}

        <div className="mt-6">

          <h3 className="text-gray-400">

            Date

          </h3>

          <p className="mt-2 text-white">

            {

              note.created_at

                ? new Date(note.created_at).toLocaleString()

                : "-"

            }

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Customer Ledger

            </span>

            <span className="text-white">

              {note.ledger_name}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Company

            </span>

            <span className="text-white">

              {note.company_name}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Amount

            </span>

            <span className="text-green-400 font-semibold">

              ₹ {Number(note.amount).toLocaleString()}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Reason

            </span>

            <span className="text-white">

              {note.reason}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Reference Invoice

            </span>

            <span className="text-white">

              {note.reference_invoice || "-"}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Status

            </span>

            <span className="text-green-400 font-semibold">

              {note.status}

            </span>

          </div>

          <div className="border-b border-gray-700 pb-3">

            <h3 className="text-gray-400">

              Narration

            </h3>

            <p className="mt-2 text-white">

              {note.narration}

            </p>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">

          <button

            onClick={printVoucher}

            className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl text-white"

          >

            Print

          </button>

          <button

            onClick={() => downloadCreditNotePDF(note)}

            className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl text-white"

          >

            Download PDF

          </button>

          <button

            onClick={onClose}

            className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white"

          >

            Close

          </button>

        </div>

      </div>

    </div>

  );

}