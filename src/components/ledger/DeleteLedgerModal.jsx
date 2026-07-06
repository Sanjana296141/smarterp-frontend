export default function DeleteLedgerModal({

  open,

  ledger,

  onClose,

  onDelete,

}) {

  if (!open) return null;

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/60
      flex
      items-center
      justify-center
      z-50
      "
    >

      <div
        className="
        bg-[#111827]
        rounded-xl
        w-[420px]
        p-8
        border
        border-white/10
        "
      >

        <h2 className="text-2xl font-bold text-white">

          Delete Ledger

        </h2>

        <p className="text-gray-400 mt-4">

          Are you sure you want to delete

        </p>

        <h3 className="text-white font-semibold mt-2">

          {ledger?.name} ?

        </h3>

        <div className="flex justify-end gap-4 mt-8">

          <button

            onClick={onClose}

            className="
            px-5
            py-2
            rounded-lg
            bg-gray-700
            text-white
            "

          >

            Cancel

          </button>

          <button

            onClick={() => onDelete(ledger.id)}

            className="
            px-5
            py-2
            rounded-lg
            bg-red-600
            text-white
            hover:bg-red-700
            "

          >

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}