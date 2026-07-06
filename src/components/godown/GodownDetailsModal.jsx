import { printVoucher } from "../../utils/printVoucher";
import { downloadGodownPDF } from "../../utils/pdfVoucher";

export default function GodownDetailsModal({

  open,

  godown,

  onClose,

}) {

  if (!open || !godown) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div className="w-[650px] rounded-2xl bg-[#111827] border border-white/10 p-8">

        {/* Header */}

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold text-white">

            Godown Details

          </h2>

          <button

            onClick={onClose}

            className="text-2xl text-gray-400 hover:text-white"

          >

            ✕

          </button>

        </div>

        {/* Godown Number */}

        <div className="mt-8">

          <h3 className="text-gray-400">

            Godown Number

          </h3>

          <p className="mt-2 text-2xl font-semibold text-white">

            GD{String(godown.id).padStart(4, "0")}

          </p>

        </div>

        {/* Created */}

        <div className="mt-6">

          <h3 className="text-gray-400">

            Created At

          </h3>

          <p className="mt-2 text-white">

            {

              godown.created_at

                ? new Date(godown.created_at).toLocaleString()

                : "-"

            }

          </p>

        </div>

        {/* Details */}

        <div className="mt-8 space-y-5">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Name

            </span>

            <span className="text-white">

              {godown.name}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Location

            </span>

            <span className="text-white">

              {godown.location}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Manager

            </span>

            <span className="text-white">

              {godown.manager || "-"}

            </span>

          </div>

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Contact

            </span>

            <span className="text-white">

              {godown.contact || "-"}

            </span>

          </div>

          <div className="border-b border-gray-700 pb-3">

            <h3 className="text-gray-400">

              Description

            </h3>

            <p className="mt-2 text-white">

              {godown.description || "-"}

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

            onClick={() => downloadGodownPDF(godown)}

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