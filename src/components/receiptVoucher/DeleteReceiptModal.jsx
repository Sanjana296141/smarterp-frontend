export default function DeleteReceiptModal({

  open,

  receipt,

  onClose,

  onDelete,

}) {

  if (!open || !receipt) return null;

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

            Delete Receipt Voucher

          </h2>

          <p className="mt-4 text-gray-400">

            Are you sure you want to delete this receipt?

          </p>

          <div
            className="
            mt-6
            rounded-xl
            bg-[#1F2937]
            border
            border-gray-700
            p-4
            "
          >

            <h3 className="text-white text-xl font-semibold">

              Receipt #{receipt.id}

            </h3>

            <p className="mt-3 text-green-400 font-semibold">

              ₹ {receipt.amount}

            </p>

            <p className="mt-2 text-gray-400">

              {receipt.narration}

            </p>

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

              onClick={() => onDelete(receipt.id)}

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