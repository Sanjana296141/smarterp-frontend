export default function DeleteUnitModal({

  open,

  unit,

  onClose,

  onDelete,

}) {

  if (!open || !unit) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      <div
        className="
        w-[500px]
        rounded-2xl
        bg-[#111827]
        border
        border-white/10
        p-8
        "
      >

        {/* Header */}

        <h2 className="text-3xl font-bold text-red-500">

          Delete Unit

        </h2>

        <p className="mt-5 text-gray-300">

          Are you sure you want to delete this Unit?

        </p>

        {/* Details */}

        <div className="mt-8 space-y-4">

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Unit No

            </span>

            <span className="text-white">

              UN{String(unit.id).padStart(4, "0")}

            </span>

          </div>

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

          <div className="flex justify-between border-b border-gray-700 pb-3">

            <span className="text-gray-400">

              Description

            </span>

            <span className="text-white">

              {unit.description || "-"}

            </span>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-10 flex justify-end gap-4">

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

            onClick={() => onDelete(unit.id)}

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

  );

}