export default function DeleteJournalModal({

  open,

  journal,

  onClose,

  onDelete,

}) {

  if (!open || !journal) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div
        className="
        w-[450px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        <div className="text-center">

          <div className="text-6xl">

            ⚠️

          </div>

          <h2 className="mt-5 text-3xl font-bold text-white">

            Delete Journal Voucher

          </h2>

          <p className="mt-4 text-gray-400">

            Are you sure you want to delete this journal voucher?

          </p>

          <div
            className="
            mt-6
            rounded-xl
            bg-[#1F2937]
            border
            border-gray-700
            p-4
            text-left
            "
          >

            <div className="space-y-2">

              <p className="text-white">

                <span className="text-gray-400">

                  Voucher :

                </span>

                {" "}
                JV{String(journal.id).padStart(4, "0")}

              </p>

              <p className="text-white">

                <span className="text-gray-400">

                  Debit Ledger :

                </span>

                {" "}
                {journal.debit_ledger_name || journal.debit_ledger_id}

              </p>

              <p className="text-white">

                <span className="text-gray-400">

                  Credit Ledger :

                </span>

                {" "}
                {journal.credit_ledger_name || journal.credit_ledger_id}

              </p>

              <p className="text-green-400 font-semibold">

                ₹ {Number(journal.amount).toLocaleString()}

              </p>

            </div>

          </div>

          <div className="mt-8 flex justify-center gap-4">

            <button

              onClick={onClose}

              className="
              rounded-xl
              bg-gray-700
              hover:bg-gray-600
              px-6
              py-3
              text-white
              "

            >

              Cancel

            </button>

            <button

              onClick={() => onDelete(journal.id)}

              className="
              rounded-xl
              bg-red-600
              hover:bg-red-700
              px-6
              py-3
              text-white
              "

            >

              Delete

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}